'use client';

import { useState } from 'react';
import Icon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';

interface Transaction {
  id: string;
  customerName: string;
  customerImage: string;
  customerImageAlt: string;
  amount: number;
  fraudScore: number;
  timestamp: string;
  type: string;
  status: 'pending' | 'approved' | 'flagged' | 'blocked';
  riskLevel: 'low' | 'medium' | 'high' | 'critical';
}

interface TransactionRowProps {
  transaction: Transaction;
  onAction: (id: string, action: 'approve' | 'flag' | 'block') => void;
}

const TransactionRow = ({ transaction, onAction }: TransactionRowProps) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const getRiskColor = (score: number) => {
    if (score >= 0.8) return 'text-error bg-error/10';
    if (score >= 0.6) return 'text-warning bg-warning/10';
    if (score >= 0.4) return 'text-accent bg-accent/10';
    return 'text-success bg-success/10';
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved':
        return 'text-success bg-success/10';
      case 'flagged':
        return 'text-warning bg-warning/10';
      case 'blocked':
        return 'text-error bg-error/10';
      default:
        return 'text-secondary bg-secondary/10';
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden hover:shadow-md transition-smooth">
      <div className="p-4">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 flex-1 min-w-0">
            <div className="relative w-10 h-10 rounded-full overflow-hidden flex-shrink-0">
              <AppImage
                src={transaction.customerImage}
                alt={transaction.customerImageAlt}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-sm font-semibold text-text-primary truncate">
                {transaction.customerName}
              </h4>
              <p className="text-xs text-text-secondary truncate">
                {transaction.type} • {transaction.timestamp}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 flex-shrink-0">
            <div className="text-right hidden sm:block">
              <p className="text-lg font-semibold text-text-primary">
                ${transaction.amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </p>
              <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${getStatusColor(transaction.status)}`}>
                {transaction.status.toUpperCase()}
              </span>
            </div>

            <div className={`flex items-center justify-center w-16 h-16 rounded-lg ${getRiskColor(transaction.fraudScore)}`}>
              <div className="text-center">
                <p className="text-xl font-bold">{(transaction.fraudScore * 100).toFixed(0)}%</p>
                <p className="text-[10px] font-medium uppercase">{transaction.riskLevel}</p>
              </div>
            </div>

            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="p-2 hover:bg-muted rounded-md transition-smooth"
            >
              <Icon
                name={isExpanded ? 'ChevronUpIcon' : 'ChevronDownIcon'}
                size={20}
                className="text-text-secondary"
              />
            </button>
          </div>
        </div>

        <div className="sm:hidden mt-3 flex items-center justify-between">
          <p className="text-lg font-semibold text-text-primary">
            ${transaction.amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </p>
          <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${getStatusColor(transaction.status)}`}>
            {transaction.status.toUpperCase()}
          </span>
        </div>
      </div>

      {isExpanded && (
        <div className="border-t border-border bg-muted/30 p-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <p className="text-xs text-text-secondary mb-1">Transaction ID</p>
              <p className="text-sm font-medium text-text-primary">{transaction.id}</p>
            </div>
            <div>
              <p className="text-xs text-text-secondary mb-1">Risk Assessment</p>
              <p className="text-sm font-medium text-text-primary">
                Fraud Probability: {(transaction.fraudScore * 100).toFixed(1)}%
              </p>
            </div>
          </div>

          {transaction.status === 'pending' && (
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => onAction(transaction.id, 'approve')}
                className="flex items-center gap-2 px-4 py-2 bg-success text-success-foreground rounded-md text-sm font-medium hover:bg-success/90 transition-smooth"
              >
                <Icon name="CheckCircleIcon" size={18} variant="solid" />
                <span>Approve</span>
              </button>
              <button
                onClick={() => onAction(transaction.id, 'flag')}
                className="flex items-center gap-2 px-4 py-2 bg-warning text-warning-foreground rounded-md text-sm font-medium hover:bg-warning/90 transition-smooth"
              >
                <Icon name="FlagIcon" size={18} variant="solid" />
                <span>Flag for Review</span>
              </button>
              <button
                onClick={() => onAction(transaction.id, 'block')}
                className="flex items-center gap-2 px-4 py-2 bg-error text-error-foreground rounded-md text-sm font-medium hover:bg-error/90 transition-smooth"
              >
                <Icon name="XCircleIcon" size={18} variant="solid" />
                <span>Block</span>
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default TransactionRow;