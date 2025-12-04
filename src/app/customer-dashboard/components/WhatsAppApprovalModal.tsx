'use client';

import { useState, useEffect, useCallback } from 'react';
import Icon from '@/components/ui/AppIcon';

interface WhatsAppApprovalModalProps {
  isOpen: boolean;
  transactionId: string;
  amount: string;
  recipient: string;
  phoneNumber: string;
  onApproved: () => void;
  onDeclined: () => void;
  onTimeout: () => void;
}

const WhatsAppApprovalModal = ({
  isOpen,
  transactionId,
  amount,
  recipient,
  phoneNumber,
  onApproved,
  onDeclined,
  onTimeout,
}: WhatsAppApprovalModalProps) => {
  const [timeRemaining, setTimeRemaining] = useState(60);
  const [status, setStatus] = useState<'waiting' | 'approved' | 'declined' | 'timeout' | 'config_error' | 'dev_mode'>('waiting');
  const [error, setError] = useState<string | null>(null);
  const [errorDetails, setErrorDetails] = useState<string | null>(null);
  const [isDevMode, setIsDevMode] = useState(false);

  const checkApprovalStatus = useCallback(async () => {
    try {
      const response = await fetch('/api/check-whatsapp-approval', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ transactionId }),
      });

      const data = await response.json();

      if (data.status === 'approved') {
        setStatus('approved');
        setTimeout(() => onApproved(), 1500);
      } else if (data.status === 'declined') {
        setStatus('declined');
        setTimeout(() => onDeclined(), 1500);
      }
    } catch (err) {
      console.error('Error checking approval status:', err);
    }
  }, [transactionId, onApproved, onDeclined]);

  useEffect(() => {
    if (!isOpen) {
      setTimeRemaining(60);
      setStatus('waiting');
      setError(null);
      setErrorDetails(null);
      setIsDevMode(false);
      return;
    }

    const sendApprovalRequest = async () => {
      try {
        console.log('Sending WhatsApp approval request:', { phoneNumber, transactionId, amount, recipient });
        
        const response = await fetch('/api/send-whatsapp-approval', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            to: phoneNumber,
            transactionId,
            amount,
            recipient,
          }),
        });

        const data = await response.json();
        console.log('WhatsApp approval response:', { status: response.status, data });

        // Check if running in development mode
        if (response.ok && data.devMode) {
          setIsDevMode(true);
          setStatus('dev_mode');
          console.log('🔧 Running in development mode - WhatsApp message simulated');
          return;
        }

        if (!response.ok) {
          // Extract detailed error information from nested response
          let errorMessage = 'Failed to send WhatsApp approval request';
          let configError = false;
          
          // Priority order: Edge Function details > API error details > generic error
          if (data.details?.error) {
            errorMessage = data.details.error;
            
            // Add specific details if available
            if (data.details.details) {
              if (typeof data.details.details === 'string') {
                errorMessage += ': ' + data.details.details;
              } else if (data.details.details.message) {
                errorMessage += ': ' + data.details.details.message;
              }
            }
          } else if (data.details?.message) {
            errorMessage = data.details.message;
          } else if (data.error) {
            errorMessage = data.error;
          }

          // Check for configuration errors
          if (data.details?.setupRequired || errorMessage.includes('Twilio configuration missing') || errorMessage.includes('TWILIO_')) {
            configError = true;
            setErrorDetails('Twilio WhatsApp integration requires configuration. For production use, administrator must set up Twilio credentials in Supabase. For local development, you can enable dev mode by setting ENABLE_WHATSAPP_DEV_MODE=true in Edge Function secrets.');
          } else if (errorMessage.includes('authenticate') || errorMessage.includes('20003')) {
            configError = true;
            setErrorDetails('Twilio authentication failed. Verify Account SID and Auth Token are correct in Supabase Edge Function secrets.');
          } else if (errorMessage.includes('21606') || errorMessage.includes('WhatsApp number') || errorMessage.includes('not verified') || errorMessage.includes('sandbox')) {
            configError = true;
            setErrorDetails('Twilio WhatsApp sandbox not properly set up. To use sandbox: 1) Send WhatsApp message "join <sandbox-code>" to +1 415 523 8886, 2) Set TWILIO_WHATSAPP_NUMBER=+14155238886 in Supabase Edge Function secrets (without "whatsapp:" prefix), 3) Redeploy Edge Function. See TWILIO_SETUP_GUIDE.md for detailed instructions.');
          } else if (errorMessage.includes('21211') || errorMessage.includes('phone number format') || errorMessage.includes('not a valid phone number')) {
            configError = true;
            setErrorDetails('Invalid WhatsApp number format in Supabase Edge Function secrets. Ensure TWILIO_WHATSAPP_NUMBER is set as +14155238886 (without "whatsapp:" prefix). Format: +[country_code][number]');
          } else if (errorMessage.includes('phone') || errorMessage.includes('21211')) {
            setErrorDetails('Phone number must include country code (e.g., +1234567890).');
          }

          if (configError) {
            setStatus('config_error');
          }

          setError(errorMessage);
          throw new Error(errorMessage);
        }

        console.log('WhatsApp approval sent successfully:', data);
      } catch (err: any) {
        let errorMessage = err.message || 'Unknown error occurred';
        setError(errorMessage);
        console.error('Error sending WhatsApp approval:', err);
      }
    };

    sendApprovalRequest();

    const timer = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          if (status === 'waiting' || status === 'dev_mode') {
            setStatus('timeout');
            setTimeout(() => onTimeout(), 1500);
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    const pollInterval = setInterval(checkApprovalStatus, 3000);

    return () => {
      clearInterval(timer);
      clearInterval(pollInterval);
    };
  }, [isOpen, transactionId, amount, recipient, phoneNumber, checkApprovalStatus, onTimeout, status]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="bg-card border border-border rounded-lg p-8 max-w-md w-full mx-4 shadow-2xl">
        {status === 'dev_mode' && (
          <>
            <div className="flex items-center justify-center mb-6">
              <div className="relative">
                <div className="w-24 h-24 rounded-full border-4 border-blue-500/20 flex items-center justify-center bg-blue-500/10">
                  <Icon name="WrenchScrewdriverIcon" size={40} className="text-blue-500" />
                </div>
                <div className="absolute -top-2 -right-2 bg-blue-500 text-white rounded-full w-12 h-12 flex items-center justify-center text-lg font-bold">
                  {timeRemaining}
                </div>
              </div>
            </div>

            <h2 className="text-2xl font-bold text-text-primary text-center mb-2">
              Development Mode Active
            </h2>
            <p className="text-text-secondary text-center mb-6">
              WhatsApp approval simulated for testing
            </p>

            <div className="bg-blue-500/10 border border-blue-500 rounded-lg p-4 mb-4">
              <div className="flex gap-3">
                <Icon name="InformationCircleIcon" size={20} className="text-blue-500 flex-shrink-0" />
                <div className="text-sm text-text-secondary">
                  <p className="font-semibold text-text-primary mb-2">Testing Mode Enabled</p>
                  <p className="mb-2">Twilio credentials not configured, running in development simulation mode.</p>
                  <p className="text-xs">To test approval flow: Use browser console or manually approve in database.</p>
                </div>
              </div>
            </div>

            <div className="bg-background rounded-lg p-4 mb-6 space-y-2">
              <div className="flex justify-between">
                <span className="text-text-secondary">Amount:</span>
                <span className="text-text-primary font-semibold">${amount}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">Recipient:</span>
                <span className="text-text-primary font-semibold">{recipient}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">Transaction ID:</span>
                <span className="text-text-primary font-mono text-sm">{transactionId}</span>
              </div>
            </div>

            <div className="bg-warning/10 border border-warning rounded-lg p-4">
              <div className="flex gap-3">
                <Icon name="ExclamationTriangleIcon" size={20} className="text-warning flex-shrink-0" />
                <div className="text-sm text-text-secondary">
                  <p className="font-semibold text-text-primary mb-1">Production Setup Required</p>
                  <p>Configure Twilio credentials in Supabase Edge Function secrets for real WhatsApp messaging.</p>
                  <p className="mt-2 text-blue-500">See TWILIO_SETUP_GUIDE.md for instructions</p>
                </div>
              </div>
            </div>
          </>
        )}

        {status === 'config_error' && (
          <div className="text-center">
            <div className="flex items-center justify-center mb-4">
              <div className="w-24 h-24 rounded-full bg-warning/20 flex items-center justify-center">
                <Icon name="ExclamationTriangleIcon" size={48} className="text-warning" />
              </div>
            </div>
            <h2 className="text-2xl font-bold text-warning mb-3">Configuration Required</h2>
            <p className="text-text-secondary mb-4">{error}</p>
            
            {errorDetails && (
              <div className="bg-blue-500/10 border border-blue-500 rounded-lg p-4 mb-4 text-left">
                <div className="flex gap-3">
                  <Icon name="InformationCircleIcon" size={20} className="text-blue-500 flex-shrink-0" />
                  <div className="text-sm text-text-secondary">
                    <p className="font-semibold text-text-primary mb-1">Setup Options:</p>
                    <p>{errorDetails}</p>
                  </div>
                </div>
              </div>
            )}

            <div className="bg-background rounded-lg p-4 mb-4 text-left space-y-3">
              <div className="space-y-2">
                <p className="text-sm font-semibold text-text-primary">🔧 Development Mode (Quick Test):</p>
                <div className="ml-4 space-y-1 text-sm text-text-secondary">
                  <p>1. Add to Supabase Edge Function secrets:</p>
                  <div className="ml-4 font-mono text-xs bg-background-dark p-2 rounded">
                    <p>ENABLE_WHATSAPP_DEV_MODE=true</p>
                  </div>
                  <p>2. Redeploy Edge Function</p>
                  <p>3. Simulates WhatsApp without Twilio setup</p>
                </div>
              </div>

              <div className="border-t border-border pt-3 space-y-2">
                <p className="text-sm font-semibold text-text-primary">🚀 Production Setup:</p>
                <div className="ml-4 space-y-1 text-sm text-text-secondary">
                  <p>1. Get Twilio credentials from console.twilio.com</p>
                  <p>2. Add to Supabase Edge Function secrets:</p>
                  <div className="ml-4 font-mono text-xs bg-background-dark p-2 rounded">
                    <p>TWILIO_ACCOUNT_SID</p>
                    <p>TWILIO_AUTH_TOKEN</p>
                    <p>TWILIO_WHATSAPP_NUMBER</p>
                  </div>
                  <p>3. Redeploy Edge Function</p>
                  <p className="mt-2 text-blue-500">See TWILIO_SETUP_GUIDE.md for details</p>
                </div>
              </div>
            </div>

            <button
              onClick={onTimeout}
              className="w-full bg-primary text-primary-foreground rounded-lg py-3 font-semibold hover:bg-primary/90 transition-colors"
            >
              Close
            </button>
          </div>
        )}

        {status === 'waiting' && (
          <>
            <div className="flex items-center justify-center mb-6">
              <div className="relative">
                <div className="w-24 h-24 rounded-full border-4 border-primary/20 flex items-center justify-center">
                  <Icon name="DevicePhoneMobileIcon" size={40} className="text-primary" />
                </div>
                <div className="absolute -top-2 -right-2 bg-primary text-primary-foreground rounded-full w-12 h-12 flex items-center justify-center text-lg font-bold">
                  {timeRemaining}
                </div>
              </div>
            </div>

            <h2 className="text-2xl font-bold text-text-primary text-center mb-2">
              WhatsApp Approval Required
            </h2>
            <p className="text-text-secondary text-center mb-6">
              We've sent an approval request to your WhatsApp
            </p>

            <div className="bg-background rounded-lg p-4 mb-6 space-y-2">
              <div className="flex justify-between">
                <span className="text-text-secondary">Amount:</span>
                <span className="text-text-primary font-semibold">${amount}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">Recipient:</span>
                <span className="text-text-primary font-semibold">{recipient}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">Phone:</span>
                <span className="text-text-primary font-semibold">{phoneNumber}</span>
              </div>
            </div>

            {error && (
              <div className="bg-error/10 border border-error rounded-lg p-3 mb-4">
                <div className="flex items-center gap-2">
                  <Icon name="XCircleIcon" size={18} className="text-error" variant="solid" />
                  <p className="text-sm text-error">{error}</p>
                </div>
              </div>
            )}

            <div className="bg-blue-500/10 border border-blue-500 rounded-lg p-4">
              <div className="flex gap-3">
                <Icon name="InformationCircleIcon" size={20} className="text-blue-500 flex-shrink-0" />
                <div className="text-sm text-text-secondary">
                  <p className="font-semibold text-text-primary mb-1">Reply to WhatsApp message:</p>
                  <p>• Reply <span className="font-mono bg-success/20 text-success px-1 rounded">YES ITSME</span> to approve</p>
                  <p>• Reply <span className="font-mono bg-error/20 text-error px-1 rounded">NO</span> to decline</p>
                </div>
              </div>
            </div>
          </>
        )}

        {status === 'approved' && (
          <div className="text-center">
            <div className="flex items-center justify-center mb-4">
              <div className="w-24 h-24 rounded-full bg-success/20 flex items-center justify-center">
                <Icon name="CheckCircleIcon" size={48} className="text-success" variant="solid" />
              </div>
            </div>
            <h2 className="text-2xl font-bold text-success mb-2">Transaction Approved!</h2>
            <p className="text-text-secondary">Processing your transaction...</p>
          </div>
        )}

        {status === 'declined' && (
          <div className="text-center">
            <div className="flex items-center justify-center mb-4">
              <div className="w-24 h-24 rounded-full bg-error/20 flex items-center justify-center">
                <Icon name="XCircleIcon" size={48} className="text-error" variant="solid" />
              </div>
            </div>
            <h2 className="text-2xl font-bold text-error mb-2">Transaction Declined</h2>
            <p className="text-text-secondary">You declined this transaction</p>
          </div>
        )}

        {status === 'timeout' && (
          <div className="text-center">
            <div className="flex items-center justify-center mb-4">
              <div className="w-24 h-24 rounded-full bg-warning/20 flex items-center justify-center">
                <Icon name="ClockIcon" size={48} className="text-warning" />
              </div>
            </div>
            <h2 className="text-2xl font-bold text-warning mb-2">Approval Timeout</h2>
            <p className="text-text-secondary">Transaction cancelled due to no response</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default WhatsAppApprovalModal;