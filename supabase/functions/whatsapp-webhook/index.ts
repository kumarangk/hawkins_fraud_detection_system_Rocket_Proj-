import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

Deno?.serve(async (req) => {
  if (req?.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const formData = await req?.formData();
    const body = formData?.get('Body')?.toString()?.toUpperCase()?.trim() || '';
    const from = formData?.get('From')?.toString() || '';
    const messageSid = formData?.get('MessageSid')?.toString() || '';

    console.log('WhatsApp webhook received:', { body, from, messageSid });

    const supabaseClient = createClient(
      Deno?.env?.get('SUPABASE_URL') ?? '',
      Deno?.env?.get('SUPABASE_ANON_KEY') ?? ''
    );

    const { data: pendingApproval, error: fetchError } = await supabaseClient?.from('whatsapp_approvals')?.select('*')?.eq('phone_number', from.replace('whatsapp:', ''))?.eq('status', 'pending')?.order('created_at', { ascending: false })?.limit(1)?.single();

    if (fetchError || !pendingApproval) {
      console.log('No pending approval found for:', from);
      return new Response('OK', {
        status: 200,
        headers: { 'Content-Type': 'text/plain' },
      });
    }

    let approved = false;
    let status = 'pending';

    if (body === 'YES ITSME' || body === 'YES' || body?.includes('YES ITSME')) {
      approved = true;
      status = 'approved';
    } else if (body === 'NO') {
      approved = false;
      status = 'declined';
    }

    if (status !== 'pending') {
      const { error: updateError } = await supabaseClient?.from('whatsapp_approvals')?.update({
          approved,
          status,
          approved_at: new Date()?.toISOString(),
          response_message: body,
        })?.eq('id', pendingApproval?.id);

      if (updateError) {
        console.error('Error updating approval:', updateError);
      } else {
        console.log('Approval updated successfully:', { transactionId: pendingApproval?.transaction_id, approved });
      }
    }

    return new Response('OK', {
      status: 200,
      headers: { 'Content-Type': 'text/plain' },
    });
  } catch (error) {
    console.error('Webhook processing error:', error);
    return new Response('OK', {
      status: 200,
      headers: { 'Content-Type': 'text/plain' },
    });
  }
});