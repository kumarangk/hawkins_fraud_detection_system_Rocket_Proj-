import React from 'react';
import Icon from '@/components/ui/AppIcon';
import Link from 'next/link';

interface RelatedTransaction {
  id: string;
  date: string;
  merchant: string;
  amount: number;
  similarity: number;
  fraudScore: number;
  status: 'approved' | 'flagged' | 'blocked';
}

interface RelatedTransactionsPanelProps {
  transactions: RelatedTransaction[];
}

const RelatedTransactionsPanel = ({ transactions }: RelatedTransactionsPanelProps) => {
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

  const getSimilarityColor = (similarity: number) => {
    if (similarity >= 0.8) return 'text-error';
    if (similarity >= 0.6) return 'text-warning';
    return 'text-accent';
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-text-primary">Related Transactions</h2>
        <span className="text-sm text-text-secondary">{transactions.length} similar patterns found</span>
      </div>

      <div className="space-y-3">
        {transactions.map((transaction) => (
          <Link
            key={transaction.id}
            href={`/transaction-review?id=${transaction.id}`}
            className="block p-4 border border-border rounded-lg hover:bg-muted hover:border-primary/50 transition-smooth"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <p className="text-sm font-medium text-text-primary">{transaction.merchant}</p>
                  <span className={`px-2 py-0.5 rounded text-xs font-medium ${getStatusColor(transaction.status)}`}>
                    {transaction.status}
                  </span>
                </div>

                <div className="flex items-center gap-4 text-xs text-text-secondary">
                  <span className="flex items-center gap-1">
                    <Icon name="CalendarIcon" size={14} />
                    {transaction.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <Icon name="CurrencyDollarIcon" size={14} />
                    ${transaction.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </span>
                </div>
              </div>

              <div className="text-right">
                <p className={`text-sm font-semibold ${getSimilarityColor(transaction.similarity)}`}>
                  {(transaction.similarity * 100).toFixed(0)}% match
                </p>
                <p className="text-xs text-text-secondary mt-1">
                  Risk: {(transaction.fraudScore * 100).toFixed(0)}%
                </p>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {transactions.length === 0 && (
        <div className="text-center py-8">
          <Icon name="MagnifyingGlassIcon" size={48} className="text-text-secondary mx-auto mb-3" />
          <p className="text-sm text-text-secondary">No related transactions found</p>
        </div>
      )}
    </div>
  );
};

export default RelatedTransactionsPanel;