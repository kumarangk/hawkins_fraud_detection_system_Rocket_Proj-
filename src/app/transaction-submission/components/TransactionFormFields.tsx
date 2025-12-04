'use client';

import { useState, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';

interface Recipient {
  id: string;
  name: string;
  accountNumber: string;
  bankName: string;
  routingNumber: string;
}

interface TransactionFormFieldsProps {
  formData: {
    recipientId: string;
    recipientName: string;
    recipientAccount: string;
    recipientBank: string;
    recipientRouting: string;
    amount: string;
    transactionType: string;
    description: string;
  };
  onFormChange: (field: string, value: string) => void;
  errors: Record<string, string>;
}

const TransactionFormFields = ({ formData, onFormChange, errors }: TransactionFormFieldsProps) => {
  const [isHydrated, setIsHydrated] = useState(false);
  const [showSavedRecipients, setShowSavedRecipients] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const savedRecipients: Recipient[] = [
    {
      id: '1',
      name: 'John Smith',
      accountNumber: '****5678',
      bankName: 'Chase Bank',
      routingNumber: '021000021'
    },
    {
      id: '2',
      name: 'Sarah Johnson',
      accountNumber: '****9012',
      bankName: 'Bank of America',
      routingNumber: '026009593'
    },
    {
      id: '3',
      name: 'Michael Brown',
      accountNumber: '****3456',
      bankName: 'Wells Fargo',
      routingNumber: '121000248'
    }
  ];

  const transactionTypes = [
    { value: '', label: 'Select Transaction Type' },
    { value: 'transfer', label: 'Bank Transfer' },
    { value: 'payment', label: 'Bill Payment' },
    { value: 'wire', label: 'Wire Transfer' },
    { value: 'ach', label: 'ACH Payment' },
    { value: 'international', label: 'International Transfer' }
  ];

  const handleRecipientSelect = (recipient: Recipient) => {
    onFormChange('recipientId', recipient.id);
    onFormChange('recipientName', recipient.name);
    onFormChange('recipientAccount', recipient.accountNumber);
    onFormChange('recipientBank', recipient.bankName);
    onFormChange('recipientRouting', recipient.routingNumber);
    setShowSavedRecipients(false);
  };

  const formatAmount = (value: string) => {
    const numericValue = value.replace(/[^0-9.]/g, '');
    const parts = numericValue.split('.');
    if (parts.length > 2) return formData.amount;
    if (parts[1] && parts[1].length > 2) return formData.amount;
    return numericValue;
  };

  const handleAmountChange = (value: string) => {
    const formatted = formatAmount(value);
    onFormChange('amount', formatted);
  };

  if (!isHydrated) {
    return (
      <div className="space-y-6">
        <div className="h-20 bg-muted rounded-md animate-pulse"></div>
        <div className="h-20 bg-muted rounded-md animate-pulse"></div>
        <div className="h-20 bg-muted rounded-md animate-pulse"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-text-primary mb-2">
          Recipient Information
        </label>
        <div className="relative">
          <button
            type="button"
            onClick={() => setShowSavedRecipients(!showSavedRecipients)}
            className="w-full flex items-center justify-between px-4 py-3 bg-card border border-border rounded-md text-left hover:bg-muted transition-smooth"
          >
            <span className="text-sm text-text-secondary">
              {formData.recipientName || 'Select saved recipient or enter new'}
            </span>
            <Icon name="ChevronDownIcon" size={20} className="text-text-secondary" />
          </button>
          {showSavedRecipients && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-popover border border-border rounded-md shadow-lg z-10 max-h-64 overflow-y-auto">
              {savedRecipients.map((recipient) => (
                <button
                  key={recipient.id}
                  type="button"
                  onClick={() => handleRecipientSelect(recipient)}
                  className="w-full px-4 py-3 text-left hover:bg-muted transition-smooth border-b border-border last:border-b-0"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex items-center justify-center w-10 h-10 bg-primary/10 rounded-full">
                      <Icon name="UserIcon" size={20} className="text-primary" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-popover-foreground">{recipient.name}</p>
                      <p className="text-xs text-muted-foreground">{recipient.bankName} • {recipient.accountNumber}</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="recipientName" className="block text-sm font-medium text-text-primary mb-2">
            Recipient Name *
          </label>
          <input
            type="text"
            id="recipientName"
            value={formData.recipientName}
            onChange={(e) => onFormChange('recipientName', e.target.value)}
            className={`w-full px-4 py-3 bg-card border ${errors.recipientName ? 'border-error' : 'border-border'} rounded-md text-sm text-text-primary placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 transition-smooth`}
            placeholder="Enter recipient full name"
          />
          {errors.recipientName && (
            <p className="mt-1 text-xs text-error flex items-center gap-1">
              <Icon name="ExclamationCircleIcon" size={14} />
              {errors.recipientName}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="recipientAccount" className="block text-sm font-medium text-text-primary mb-2">
            Account Number *
          </label>
          <input
            type="text"
            id="recipientAccount"
            value={formData.recipientAccount}
            onChange={(e) => onFormChange('recipientAccount', e.target.value)}
            className={`w-full px-4 py-3 bg-card border ${errors.recipientAccount ? 'border-error' : 'border-border'} rounded-md text-sm text-text-primary placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 transition-smooth`}
            placeholder="Enter account number"
          />
          {errors.recipientAccount && (
            <p className="mt-1 text-xs text-error flex items-center gap-1">
              <Icon name="ExclamationCircleIcon" size={14} />
              {errors.recipientAccount}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="recipientBank" className="block text-sm font-medium text-text-primary mb-2">
            Bank Name *
          </label>
          <input
            type="text"
            id="recipientBank"
            value={formData.recipientBank}
            onChange={(e) => onFormChange('recipientBank', e.target.value)}
            className={`w-full px-4 py-3 bg-card border ${errors.recipientBank ? 'border-error' : 'border-border'} rounded-md text-sm text-text-primary placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 transition-smooth`}
            placeholder="Enter bank name"
          />
          {errors.recipientBank && (
            <p className="mt-1 text-xs text-error flex items-center gap-1">
              <Icon name="ExclamationCircleIcon" size={14} />
              {errors.recipientBank}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="recipientRouting" className="block text-sm font-medium text-text-primary mb-2">
            Routing Number *
          </label>
          <input
            type="text"
            id="recipientRouting"
            value={formData.recipientRouting}
            onChange={(e) => onFormChange('recipientRouting', e.target.value)}
            className={`w-full px-4 py-3 bg-card border ${errors.recipientRouting ? 'border-error' : 'border-border'} rounded-md text-sm text-text-primary placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 transition-smooth`}
            placeholder="9-digit routing number"
            maxLength={9}
          />
          {errors.recipientRouting && (
            <p className="mt-1 text-xs text-error flex items-center gap-1">
              <Icon name="ExclamationCircleIcon" size={14} />
              {errors.recipientRouting}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="amount" className="block text-sm font-medium text-text-primary mb-2">
            Transaction Amount (USD) *
          </label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary">$</span>
            <input
              type="text"
              id="amount"
              value={formData.amount}
              onChange={(e) => handleAmountChange(e.target.value)}
              className={`w-full pl-8 pr-4 py-3 bg-card border ${errors.amount ? 'border-error' : 'border-border'} rounded-md text-sm text-text-primary placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 transition-smooth`}
              placeholder="0.00"
            />
          </div>
          {errors.amount && (
            <p className="mt-1 text-xs text-error flex items-center gap-1">
              <Icon name="ExclamationCircleIcon" size={14} />
              {errors.amount}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="transactionType" className="block text-sm font-medium text-text-primary mb-2">
            Transaction Type *
          </label>
          <select
            id="transactionType"
            value={formData.transactionType}
            onChange={(e) => onFormChange('transactionType', e.target.value)}
            className={`w-full px-4 py-3 bg-card border ${errors.transactionType ? 'border-error' : 'border-border'} rounded-md text-sm text-text-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-smooth`}
          >
            {transactionTypes.map((type) => (
              <option key={type.value} value={type.value}>
                {type.label}
              </option>
            ))}
          </select>
          {errors.transactionType && (
            <p className="mt-1 text-xs text-error flex items-center gap-1">
              <Icon name="ExclamationCircleIcon" size={14} />
              {errors.transactionType}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="description" className="block text-sm font-medium text-text-primary mb-2">
          Transaction Description *
        </label>
        <textarea
          id="description"
          value={formData.description}
          onChange={(e) => onFormChange('description', e.target.value)}
          rows={4}
          maxLength={500}
          className={`w-full px-4 py-3 bg-card border ${errors.description ? 'border-error' : 'border-border'} rounded-md text-sm text-text-primary placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 transition-smooth resize-none`}
          placeholder="Enter transaction purpose and details (max 500 characters)"
        />
        <div className="flex items-center justify-between mt-1">
          {errors.description ? (
            <p className="text-xs text-error flex items-center gap-1">
              <Icon name="ExclamationCircleIcon" size={14} />
              {errors.description}
            </p>
          ) : (
            <span className="text-xs text-muted-foreground">
              {formData.description.length}/500 characters
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default TransactionFormFields;