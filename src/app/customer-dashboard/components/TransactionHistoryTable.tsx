'use client';

import { useState, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';

interface Transaction {
  id: string;
  date: string;
  description: string;
  recipient: string;
  amount: number;
  status: 'completed' | 'pending' | 'flagged' | 'blocked';
  fraudScore: number;
}

interface TransactionHistoryTableProps {
  transactions: Transaction[];
}

const TransactionHistoryTable = ({ transactions }: TransactionHistoryTableProps) => {
  const [isHydrated, setIsHydrated] = useState(false);
  const [expandedRow, setExpandedRow] = useState<string | null>(null);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const getStatusConfig = (status: Transaction['status']) => {
    switch (status) {
      case 'completed':
        return {
          icon: 'CheckCircleIcon' as const,
          text: 'Completed',
          bgColor: 'bg-success/10',
          textColor: 'text-success',
          iconColor: 'text-success'
        };
      case 'pending':
        return {
          icon: 'ClockIcon' as const,
          text: 'Pending',
          bgColor: 'bg-accent/10',
          textColor: 'text-accent',
          iconColor: 'text-accent'
        };
      case 'flagged':
        return {
          icon: 'ExclamationTriangleIcon' as const,
          text: 'Flagged',
          bgColor: 'bg-warning/10',
          textColor: 'text-warning',
          iconColor: 'text-warning'
        };
      case 'blocked':
        return {
          icon: 'XCircleIcon' as const,
          text: 'Blocked',
          bgColor: 'bg-error/10',
          textColor: 'text-error',
          iconColor: 'text-error'
        };
    }
  };

  const getFraudScoreColor = (score: number) => {
    if (score < 0.3) return 'text-success';
    if (score < 0.7) return 'text-warning';
    return 'text-error';
  };

  if (!isHydrated) {
    return (
      <div className="bg-card border border-border rounded-lg overflow-hidden">
        <div className="p-6">
          <div className="w-48 h-6 bg-muted rounded animate-pulse mb-4"></div>
          <div className="space-y-3">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="h-16 bg-muted rounded animate-pulse"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden">
      <div className="p-6 border-b border-border">
        <h2 className="text-xl font-semibold text-text-primary">Recent Transactions</h2>
        <p className="text-sm text-text-secondary mt-1">View and manage your transaction history</p>
      </div>

      {/* Desktop Table View */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full">
          <thead className="bg-muted">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">Date</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">Description</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">Recipient</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-text-secondary uppercase tracking-wider">Amount</th>
              <th className="px-6 py-3 text-center text-xs font-medium text-text-secondary uppercase tracking-wider">Status</th>
              <th className="px-6 py-3 text-center text-xs font-medium text-text-secondary uppercase tracking-wider">Fraud Score</th>
              <th className="px-6 py-3 text-center text-xs font-medium text-text-secondary uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {transactions.map((transaction) => {
              const statusConfig = getStatusConfig(transaction.status);
              return (
                <tr key={transaction.id} className="hover:bg-muted/50 transition-smooth">
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-text-primary">{transaction.date}</td>
                  <td className="px-6 py-4 text-sm text-text-primary">{transaction.description}</td>
                  <td className="px-6 py-4 text-sm text-text-secondary">{transaction.recipient}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-text-primary text-right">
                    ${transaction.amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-center">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium ${statusConfig.bgColor} ${statusConfig.textColor}`}>
                      <Icon name={statusConfig.icon} size={14} variant="solid" />
                      {statusConfig.text}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-center">
                    <span className={`text-sm font-semibold ${getFraudScoreColor(transaction.fraudScore)}`}>
                      {(transaction.fraudScore * 100).toFixed(0)}%
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-center">
                    <button className="text-primary hover:text-primary/80 transition-smooth">
                      <Icon name="EyeIcon" size={18} />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Mobile Card View */}
      <div className="md:hidden divide-y divide-border">
        {transactions.map((transaction) => {
          const statusConfig = getStatusConfig(transaction.status);
          const isExpanded = expandedRow === transaction.id;

          return (
            <div key={transaction.id} className="p-4">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <p className="text-sm font-medium text-text-primary mb-1">{transaction.description}</p>
                  <p className="text-xs text-text-secondary">{transaction.date}</p>
                </div>
                <p className="text-lg font-semibold text-text-primary ml-4">
                  ${transaction.amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </p>
              </div>

              <div className="flex items-center justify-between mb-3">
                <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium ${statusConfig.bgColor} ${statusConfig.textColor}`}>
                  <Icon name={statusConfig.icon} size={14} variant="solid" />
                  {statusConfig.text}
                </span>
                <span className={`text-sm font-semibold ${getFraudScoreColor(transaction.fraudScore)}`}>
                  Fraud: {(transaction.fraudScore * 100).toFixed(0)}%
                </span>
              </div>

              <button
                onClick={() => setExpandedRow(isExpanded ? null : transaction.id)}
                className="flex items-center gap-2 text-sm font-medium text-primary hover:text-primary/80 transition-smooth"
              >
                <span>{isExpanded ? 'Hide Details' : 'View Details'}</span>
                <Icon name={isExpanded ? 'ChevronUpIcon' : 'ChevronDownIcon'} size={16} />
              </button>

              {isExpanded && (
                <div className="mt-3 pt-3 border-t border-border space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-text-secondary">Recipient:</span>
                    <span className="text-text-primary font-medium">{transaction.recipient}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-text-secondary">Transaction ID:</span>
                    <span className="text-text-primary font-mono text-xs">{transaction.id}</span>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {transactions.length === 0 && (
        <div className="p-12 text-center">
          <Icon name="InboxIcon" size={48} className="text-muted-foreground mx-auto mb-4" />
          <p className="text-text-secondary">No transactions found</p>
        </div>
      )}
    </div>
  );
};

export default TransactionHistoryTable;