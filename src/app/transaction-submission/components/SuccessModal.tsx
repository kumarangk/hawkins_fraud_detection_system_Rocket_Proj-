'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

interface SuccessModalProps {
  isOpen: boolean;
  transactionId: string;
  amount: string;
  recipientName: string;
  onClose: () => void;
}

const SuccessModal = ({ isOpen, transactionId, amount, recipientName, onClose }: SuccessModalProps) => {
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen || !isHydrated) return null;

  return (
    <div className="fixed inset-0 z-[1030] flex items-center justify-center p-4 bg-black/50">
      <div className="w-full max-w-md bg-card rounded-lg shadow-xl animate-in fade-in zoom-in duration-200">
        <div className="p-6 text-center">
          <div className="flex items-center justify-center w-16 h-16 bg-success/10 rounded-full mx-auto mb-4">
            <Icon name="CheckCircleIcon" size={40} className="text-success" variant="solid" />
          </div>
          <h2 className="text-2xl font-bold text-text-primary mb-2">Transaction Submitted!</h2>
          <p className="text-sm text-muted-foreground mb-6">
            Your transaction has been successfully submitted and is being processed.
          </p>

          <div className="p-4 bg-muted rounded-lg mb-6 text-left">
            <div className="flex items-center justify-between mb-3 pb-3 border-b border-border">
              <span className="text-sm text-muted-foreground">Transaction ID</span>
              <span className="text-sm font-mono font-medium text-text-primary">{transactionId}</span>
            </div>
            <div className="flex items-center justify-between mb-3 pb-3 border-b border-border">
              <span className="text-sm text-muted-foreground">Amount</span>
              <span className="text-sm font-semibold text-primary">${amount}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Recipient</span>
              <span className="text-sm font-medium text-text-primary">{recipientName}</span>
            </div>
          </div>

          <div className="flex items-start gap-3 p-4 bg-primary/10 rounded-lg mb-6 text-left">
            <Icon name="InformationCircleIcon" size={20} className="text-primary flex-shrink-0 mt-0.5" />
            <div className="text-sm text-text-secondary">
              <p className="font-medium text-text-primary mb-1">What happens next?</p>
              <p>You will receive an email confirmation shortly. The transaction will be processed within 1-3 business days.</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              href="/customer-dashboard"
              className="flex-1 px-6 py-3 bg-primary text-primary-foreground font-medium rounded-md hover:bg-primary/90 transition-smooth text-center"
            >
              Go to Dashboard
            </Link>
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-6 py-3 bg-card border border-border text-text-primary font-medium rounded-md hover:bg-muted transition-smooth"
            >
              Submit Another
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SuccessModal;