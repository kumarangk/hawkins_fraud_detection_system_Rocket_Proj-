import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { to, transactionId, amount, recipient } = body;

    if (!to || !transactionId || !amount || !recipient) {
      return NextResponse.json(
        { error: 'Missing required fields', details: { to, transactionId, amount, recipient } },
        { status: 400 }
      );
    }

    console.log('Invoking send-whatsapp-approval function with:', { to, transactionId, amount, recipient });

    const { data, error } = await supabase.functions.invoke('send-whatsapp-approval', {
      body: { to, transactionId, amount, recipient },
    });

    if (error) {
      console.error('Error invoking WhatsApp function:', error);
      
      // Extract detailed error from response body
      let errorDetails: any = {
        message: error.message,
        name: error.name
      };

      // Parse the actual response body from the Edge Function
      if (error.context) {
        try {
          // The context is a Response object, we need to read its body
          const response = error.context as Response;
          if (response.body && !response.bodyUsed) {
            const reader = response.body.getReader();
            const decoder = new TextDecoder();
            let responseText = '';
            
            while (true) {
              const { done, value } = await reader.read();
              if (done) break;
              responseText += decoder.decode(value, { stream: true });
            }
            
            try {
              const responseData = JSON.parse(responseText);
              errorDetails = {
                ...errorDetails,
                error: responseData.error,
                details: responseData.details
              };
            } catch (parseError) {
              errorDetails.rawResponse = responseText;
            }
          }
        } catch (contextError) {
          console.error('Could not parse error context:', contextError);
        }
      }

      return NextResponse.json(
        { 
          error: 'Failed to send WhatsApp approval', 
          details: errorDetails
        },
        { status: 500 }
      );
    }

    // Insert approval record into database
    const { error: dbError } = await supabase.from('whatsapp_approvals').insert({
      transaction_id: transactionId,
      phone_number: to,
      amount,
      recipient,
      status: 'pending',
    });

    if (dbError) {
      console.error('Error inserting approval record:', dbError);
      // Don't fail the request if database insert fails, just log it
    }

    console.log('WhatsApp approval request sent successfully:', data);

    return NextResponse.json({ success: true, data });
  } catch (error: any) {
    console.error('API error:', error);
    return NextResponse.json(
      { 
        error: 'Internal server error',
        details: {
          message: error.message,
          stack: process.env.NODE_ENV === 'development' ? error.stack : undefined
        }
      },
      { status: 500 }
    );
  }
}