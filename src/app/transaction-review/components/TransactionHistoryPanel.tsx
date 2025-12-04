import React from 'react';
import Icon from '@/components/ui/AppIcon';

interface HistoricalTransaction {
  id: string;
  date: string;
  merchant: string;
  amount: number;
  status: 'approved' | 'flagged' | 'blocked';
  fraudScore: number;
}

interface TransactionHistoryPanelProps {
  transactions: HistoricalTransaction[];
}

const TransactionHistoryPanel = ({ transactions }: TransactionHistoryPanelProps) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved':
        return 'text-success';
      case 'flagged':
        return 'text-warning';
      case 'blocked':
        return 'text-error';
      default:
        return 'text-text-secondary';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved':
        return 'CheckCircleIcon';
      case 'flagged':
        return 'ExclamationCircleIcon';
      case 'blocked':
        return 'XCircleIcon';
      default:
        return 'QuestionMarkCircleIcon';
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 shadow-sm">
      <h2 className="text-xl font-semibold text-text-primary mb-6">Recent Transaction History</h2>

      <div className="space-y-3">
        {transactions.map((transaction) => (
          <div
            key={transaction.id}
            className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-muted transition-smooth"
          >
            <div className="flex items-center gap-4 flex-1">
              <Icon
                name={getStatusIcon(transaction.status) as any}
                size={24}
                className={getStatusColor(transaction.status)}
                variant="solid"
              />

              <div className="flex-1">
                <p className="text-sm font-medium text-text-primary">{transaction.merchant}</p>
                <p className="text-xs text-text-secondary mt-1">{transaction.date}</p>
              </div>

              <div className="text-right">
                <p className="text-base font-semibold text-text-primary">
                  ${transaction.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </p>
                <p className="text-xs text-text-secondary mt-1">
                  Risk: {(transaction.fraudScore * 100).toFixed(0)}%
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {transactions.length === 0 && (
        <div className="text-center py-8">
          <Icon name="InformationCircleIcon" size={48} className="text-text-secondary mx-auto mb-3" />
          <p className="text-sm text-text-secondary">No recent transactions found</p>
        </div>
      )}
    </div>
  );
};

export default TransactionHistoryPanel;