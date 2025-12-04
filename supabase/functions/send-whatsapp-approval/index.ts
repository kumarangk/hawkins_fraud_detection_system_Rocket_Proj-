const TWILIO_ACCOUNT_SID = Deno.env.get('TWILIO_ACCOUNT_SID');
const TWILIO_AUTH_TOKEN = Deno.env.get('TWILIO_AUTH_TOKEN');
const TWILIO_WHATSAPP_NUMBER = Deno.env.get('TWILIO_WHATSAPP_NUMBER');
const ENABLE_DEV_MODE = Deno.env.get('ENABLE_WHATSAPP_DEV_MODE') === 'true';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

interface WhatsAppApprovalRequest {
  to: string;
  transactionId: string;
  amount: string;
  recipient: string;
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { to, transactionId, amount, recipient }: WhatsAppApprovalRequest = await req.json();

    if (!to || !transactionId || !amount || !recipient) {
      return new Response(
        JSON.stringify({ 
          error: 'Missing required fields', 
          details: { 
            to: to || 'missing', 
            transactionId: transactionId || 'missing', 
            amount: amount || 'missing', 
            recipient: recipient || 'missing' 
          } 
        }),
        {
          status: 400,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    }

    // Development mode fallback - simulates successful WhatsApp send
    if (ENABLE_DEV_MODE && (!TWILIO_ACCOUNT_SID || !TWILIO_AUTH_TOKEN || !TWILIO_WHATSAPP_NUMBER)) {
      console.log('🔧 DEV MODE: Simulating WhatsApp approval request:', {
        to,
        transactionId,
        amount,
        recipient
      });
      
      return new Response(
        JSON.stringify({
          success: true,
          messageSid: `DEV_MODE_${Date.now()}`,
          status: 'simulated',
          devMode: true,
          message: 'Development mode: WhatsApp message simulated. Configure Twilio credentials for production.'
        }),
        {
          status: 200,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    }

    // Validate Twilio credentials for production
    if (!TWILIO_ACCOUNT_SID || !TWILIO_AUTH_TOKEN || !TWILIO_WHATSAPP_NUMBER) {
      console.error('Missing Twilio credentials:', {
        hasSid: !!TWILIO_ACCOUNT_SID,
        hasToken: !!TWILIO_AUTH_TOKEN,
        hasNumber: !!TWILIO_WHATSAPP_NUMBER
      });
      return new Response(
        JSON.stringify({ 
          error: 'Twilio configuration missing',
          details: 'TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN, or TWILIO_WHATSAPP_NUMBER not configured in Edge Function secrets. For development testing, set ENABLE_WHATSAPP_DEV_MODE=true',
          setupRequired: true,
          setupInstructions: {
            development: 'Set ENABLE_WHATSAPP_DEV_MODE=true in Supabase Edge Function secrets',
            production: 'Set TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN, and TWILIO_WHATSAPP_NUMBER in Supabase Edge Function secrets. For sandbox testing, use +14155238886 after joining the sandbox.'
          }
        }),
        {
          status: 500,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    }

    // Format phone numbers correctly
    // Remove any existing 'whatsapp:' prefix to avoid duplication
    const cleanFromNumber = TWILIO_WHATSAPP_NUMBER.replace(/^whatsapp:/, '');
    const cleanToNumber = to.replace(/^whatsapp:/, '');
    
    // Ensure numbers have + prefix
    const formattedFromNumber = cleanFromNumber.startsWith('+') ? cleanFromNumber : `+${cleanFromNumber}`;
    const formattedToNumber = cleanToNumber.startsWith('+') ? cleanToNumber : `+${cleanToNumber}`;
    
    // Add whatsapp: prefix for Twilio API
    const twilioFromNumber = `whatsapp:${formattedFromNumber}`;
    const twilioToNumber = `whatsapp:${formattedToNumber}`;

    const message = `🏦 Hawkins Transaction Approval Required\n\nTransaction ID: ${transactionId}\nAmount: $${amount}\nRecipient: ${recipient}\n\nTo approve this transaction, reply with: YES ITSME\nTo decline, reply with: NO`;

    const twilioUrl = `https://api.twilio.com/2010-04-01/Accounts/${TWILIO_ACCOUNT_SID}/Messages.json`;
    const credentials = btoa(`${TWILIO_ACCOUNT_SID}:${TWILIO_AUTH_TOKEN}`);

    const formData = new URLSearchParams({
      To: twilioToNumber,
      From: twilioFromNumber,
      Body: message,
    });

    console.log('Sending WhatsApp message via Twilio:', {
      to: twilioToNumber,
      from: twilioFromNumber,
      transactionId,
      isSandbox: formattedFromNumber.includes('14155238886')
    });

    const response = await fetch(twilioUrl, {
      method: 'POST',
      headers: {
        'Authorization': `Basic ${credentials}`,
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: formData,
    });

    const data = await response.json();

    if (!response.ok) {
      console.error('Twilio WhatsApp API error:', {
        status: response.status,
        statusText: response.statusText,
        errorCode: data.code,
        errorMessage: data.message,
        data
      });

      // Enhanced error handling for common WhatsApp setup issues
      let errorDetails = {
        status: response.status,
        message: data.message || 'Unknown Twilio error',
        code: data.code,
        moreInfo: data.more_info
      };

      // Add specific guidance based on error codes
      if (data.code === 21606) {
        errorDetails.message = 'WhatsApp sender number not verified or configured in Twilio. For sandbox testing, ensure you have joined the Twilio WhatsApp sandbox by sending the join code to +1 415 523 8886.';
        errorDetails.setupGuide = 'https://www.twilio.com/docs/whatsapp/sandbox';
      } else if (data.code === 21211 || data.message?.includes('not a valid phone number')) {
        errorDetails.message = `Invalid WhatsApp number format. Ensure TWILIO_WHATSAPP_NUMBER is set correctly in Supabase Edge Function secrets. Format should be: +14155238886 (without 'whatsapp:' prefix)`;
      } else if (data.code === 20003) {
        errorDetails.message = 'Twilio authentication failed. Verify TWILIO_ACCOUNT_SID and TWILIO_AUTH_TOKEN are correct in Supabase Edge Function secrets.';
      }

      return new Response(
        JSON.stringify({
          error: 'Failed to send WhatsApp message via Twilio',
          details: errorDetails,
          troubleshooting: {
            sandbox: 'For Twilio Sandbox: 1) Join sandbox by messaging "join <code>" to +1 415 523 8886, 2) Set TWILIO_WHATSAPP_NUMBER=+14155238886 in Edge Function secrets',
            production: 'For Production: Complete WhatsApp Business API approval process in Twilio Console and use your approved WhatsApp Business number',
            devMode: 'For Testing Without Twilio: Set ENABLE_WHATSAPP_DEV_MODE=true in Edge Function secrets'
          }
        }),
        {
          status: response.status,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    }

    console.log('WhatsApp message sent successfully:', {
      messageSid: data.sid,
      status: data.status,
      to: twilioToNumber,
      from: twilioFromNumber
    });

    return new Response(
      JSON.stringify({
        success: true,
        messageSid: data.sid,
        status: data.status,
      }),
      {
        status: 200,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  } catch (error) {
    console.error('Error sending WhatsApp approval:', error);
    return new Response(
      JSON.stringify({ 
        error: 'Internal server error',
        details: error.message || 'Unknown error occurred'
      }),
      {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  }
});