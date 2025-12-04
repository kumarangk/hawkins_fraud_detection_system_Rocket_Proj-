import { supabase } from '@/lib/supabase';

export interface WhatsAppApprovalRequest {
  to: string;
  transactionId: string;
  amount: string;
  recipient: string;
}

export interface WhatsAppApprovalStatus {
  approved: boolean;
  status: 'pending' | 'approved' | 'declined' | 'timeout';
  approvedAt: string | null;
}

export const whatsappApprovalService = {
  async sendApprovalRequest(request: WhatsAppApprovalRequest): Promise<{ success: boolean; error?: string }> {
    try {
      const { data, error } = await supabase.functions.invoke('send-whatsapp-approval', {
        body: request,
      });

      if (error) {
        console.error('Error sending WhatsApp approval:', error);
        return { success: false, error: error.message };
      }

      await supabase.from('whatsapp_approvals').insert({
        transaction_id: request.transactionId,
        phone_number: request.to,
        amount: request.amount,
        recipient: request.recipient,
        status: 'pending',
      });

      return { success: true };
    } catch (error: any) {
      console.error('Error in sendApprovalRequest:', error);
      return { success: false, error: error.message || 'Failed to send WhatsApp approval' };
    }
  },

  async checkApprovalStatus(transactionId: string): Promise<WhatsAppApprovalStatus> {
    try {
      const { data, error } = await supabase.functions.invoke('check-whatsapp-approval', {
        body: { transactionId },
      });

      if (error) {
        console.error('Error checking approval status:', error);
        return { approved: false, status: 'pending', approvedAt: null };
      }

      return data;
    } catch (error) {
      console.error('Error in checkApprovalStatus:', error);
      return { approved: false, status: 'pending', approvedAt: null };
    }
  },

  async pollApprovalStatus(
    transactionId: string,
    onStatusChange: (status: WhatsAppApprovalStatus) => void,
    intervalMs: number = 3000
  ): Promise<() => void> {
    const pollInterval = setInterval(async () => {
      const status = await this.checkApprovalStatus(transactionId);
      onStatusChange(status);

      if (status.status !== 'pending') {
        clearInterval(pollInterval);
      }
    }, intervalMs);

    return () => clearInterval(pollInterval);
  },
};