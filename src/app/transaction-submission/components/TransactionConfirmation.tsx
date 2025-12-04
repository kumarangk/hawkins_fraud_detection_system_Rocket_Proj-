'use client';

import { useState, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';

interface TransactionConfirmationProps {
  formData: {
    recipientName: string;
    recipientAccount: string;
    recipientBank: string;
    amount: string;
    transactionType: string;
    description: string;
  };
  fraudScore: number;
  onConfirm: () => void;
  onEdit: () => void;
}

const TransactionConfirmation = ({ formData, fraudScore, onConfirm, onEdit }: TransactionConfirmationProps) => {
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const getRiskLevel = (score: number) => {
    if (score < 0.3) return { level: 'Low Risk', color: 'text-success', bgColor: 'bg-success/10' };
    if (score < 0.6) return { level: 'Medium Risk', color: 'text-warning', bgColor: 'bg-warning/10' };
    return { level: 'High Risk', color: 'text-error', bgColor: 'bg-error/10' };
  };

  const getTransactionTypeLabel = (type: string) => {
    const types: Record<string, string> = {
      transfer: 'Bank Transfer',
      payment: 'Bill Payment',
      wire: 'Wire Transfer',
      ach: 'ACH Payment',
      international: 'International Transfer'
    };
    return types[type] || type;
  };

  if (!isHydrated) {
    return (
      <div className="space-y-6">
        <div className="h-64 bg-muted rounded-lg animate-pulse"></div>
      </div>
    );
  }

  const risk = getRiskLevel(fraudScore);

  return (
    <div className="space-y-6">
      <div className="p-6 bg-card border border-border rounded-lg">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-text-primary">Transaction Summary</h3>
          <button
            type="button"
            onClick={onEdit}
            className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-primary hover:bg-primary/10 rounded-md transition-smooth"
          >
            <Icon name="PencilIcon" size={16} />
            <span>Edit</span>
          </button>
        </div>

        <div className="space-y-4">
          <div className="flex items-start justify-between py-3 border-b border-border">
            <span className="text-sm text-muted-foreground">Recipient</span>
            <div className="text-right">
              <p className="text-sm font-medium text-text-primary">{formData.recipientName}</p>
              <p className="text-xs text-muted-foreground">{formData.recipientBank}</p>
            </div>
          </div>

          <div className="flex items-center justify-between py-3 border-b border-border">
            <span className="text-sm text-muted-foreground">Account Number</span>
            <span className="text-sm font-medium text-text-primary">{formData.recipientAccount}</span>
          </div>

          <div className="flex items-center justify-between py-3 border-b border-border">
            <span className="text-sm text-muted-foreground">Amount</span>
            <span className="text-lg font-bold text-primary">${formData.amount}</span>
          </div>

          <div className="flex items-center justify-between py-3 border-b border-border">
            <span className="text-sm text-muted-foreground">Transaction Type</span>
            <span className="text-sm font-medium text-text-primary">{getTransactionTypeLabel(formData.transactionType)}</span>
          </div>

          <div className="py-3">
            <span className="text-sm text-muted-foreground block mb-2">Description</span>
            <p className="text-sm text-text-primary">{formData.description}</p>
          </div>
        </div>
      </div>

      <div className={`p-6 ${risk.bgColor} border border-border rounded-lg`}>
        <div className="flex items-center gap-3 mb-4">
          <Icon name="ShieldCheckIcon" size={24} className={risk.color} variant="solid" />
          <div>
            <h4 className={`font-semibold ${risk.color}`}>Fraud Risk Assessment</h4>
            <p className="text-sm text-muted-foreground">Score: {Math.round(fraudScore * 100)}%</p>
          </div>
        </div>
        <p className={`text-sm ${risk.color}`}>
          {risk.level === 'Low Risk' && 'This transaction appears safe and follows normal patterns.'}
          {risk.level === 'Medium Risk' && 'This transaction shows some unusual patterns. Please verify all details before proceeding.'}
          {risk.level === 'High Risk' && 'This transaction has high-risk indicators. We recommend reviewing all details carefully.'}
        </p>
      </div>

      <div className="p-6 bg-muted rounded-lg">
        <div className="flex items-center gap-3 mb-4">
          <Icon name="ClockIcon" size={20} className="text-text-secondary" />
          <h4 className="font-medium text-text-primary">Processing Information</h4>
        </div>
        <div className="space-y-2 text-sm text-text-secondary">
          <p>• Estimated processing time: 1-3 business days</p>
          <p>• Transaction will be monitored for security</p>
          <p>• You will receive confirmation via email</p>
          <p>• Funds will be debited from your account immediately</p>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button
          type="button"
          onClick={onEdit}
          className="flex-1 px-6 py-3 bg-card border border-border text-text-primary font-medium rounded-md hover:bg-muted transition-smooth"
        >
          Go Back
        </button>
        <button
          type="button"
          onClick={onConfirm}
          className="flex-1 px-6 py-3 bg-primary text-primary-foreground font-medium rounded-md hover:bg-primary/90 transition-smooth"
        >
          Confirm & Submit
        </button>
      </div>
    </div>
  );
};

export default TransactionConfirmation;