import React from 'react';

import Icon from '@/components/ui/AppIcon';

interface TransactionDetailsPanelProps {
  transaction: {
    id: string;
    amount: number;
    merchant: string;
    category: string;
    date: string;
    time: string;
    location: string;
    paymentMethod: string;
    cardLast4: string;
    status: 'pending' | 'approved' | 'flagged' | 'blocked';
  };
}

const TransactionDetailsPanel = ({ transaction }: TransactionDetailsPanelProps) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved':
        return 'bg-success/10 text-success';
      case 'flagged':
        return 'bg-warning/10 text-warning';
      case 'blocked':
        return 'bg-error/10 text-error';
      default:
        return 'bg-secondary/10 text-secondary';
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-text-primary">Transaction Details</h2>
        <span className={`px-3 py-1.5 rounded-md text-sm font-medium ${getStatusColor(transaction.status)}`}>
          {transaction.status.toUpperCase()}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium text-text-secondary">Transaction ID</label>
            <p className="text-base text-text-primary font-mono mt-1">{transaction.id}</p>
          </div>

          <div>
            <label className="text-sm font-medium text-text-secondary">Amount</label>
            <p className="text-2xl font-semibold text-text-primary mt-1">
              ${transaction.amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </p>
          </div>

          <div>
            <label className="text-sm font-medium text-text-secondary">Merchant</label>
            <p className="text-base text-text-primary mt-1">{transaction.merchant}</p>
          </div>

          <div>
            <label className="text-sm font-medium text-text-secondary">Category</label>
            <div className="flex items-center gap-2 mt-1">
              <Icon name="TagIcon" size={16} className="text-text-secondary" />
              <p className="text-base text-text-primary">{transaction.category}</p>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium text-text-secondary">Date & Time</label>
            <div className="flex items-center gap-2 mt-1">
              <Icon name="CalendarIcon" size={16} className="text-text-secondary" />
              <p className="text-base text-text-primary">{transaction.date} at {transaction.time}</p>
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-text-secondary">Location</label>
            <div className="flex items-center gap-2 mt-1">
              <Icon name="MapPinIcon" size={16} className="text-text-secondary" />
              <p className="text-base text-text-primary">{transaction.location}</p>
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-text-secondary">Payment Method</label>
            <div className="flex items-center gap-2 mt-1">
              <Icon name="CreditCardIcon" size={16} className="text-text-secondary" />
              <p className="text-base text-text-primary">{transaction.paymentMethod} •••• {transaction.cardLast4}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TransactionDetailsPanel;