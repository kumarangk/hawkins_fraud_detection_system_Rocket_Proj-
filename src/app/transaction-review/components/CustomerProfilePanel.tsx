import React from 'react';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

interface CustomerProfilePanelProps {
  customer: {
    id: string;
    name: string;
    email: string;
    phone: string;
    accountAge: string;
    totalTransactions: number;
    averageTransaction: number;
    riskScore: number;
    profileImage: string;
    profileImageAlt: string;
    accountStatus: 'active' | 'suspended' | 'under_review';
  };
}

const CustomerProfilePanel = ({ customer }: CustomerProfilePanelProps) => {
  const getRiskColor = (score: number) => {
    if (score >= 0.7) return 'text-error';
    if (score >= 0.4) return 'text-warning';
    return 'text-success';
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-success/10 text-success';
      case 'suspended':
        return 'bg-error/10 text-error';
      case 'under_review':
        return 'bg-warning/10 text-warning';
      default:
        return 'bg-secondary/10 text-secondary';
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 shadow-sm">
      <h2 className="text-xl font-semibold text-text-primary mb-6">Customer Profile</h2>

      <div className="flex flex-col md:flex-row gap-6">
        <div className="flex-shrink-0">
          <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-border">
            <AppImage
              src={customer.profileImage}
              alt={customer.profileImageAlt}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="flex-1 space-y-4">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="text-lg font-semibold text-text-primary">{customer.name}</h3>
              <p className="text-sm text-text-secondary mt-1">ID: {customer.id}</p>
            </div>
            <span className={`px-3 py-1.5 rounded-md text-xs font-medium ${getStatusColor(customer.accountStatus)}`}>
              {customer.accountStatus.replace('_', ' ').toUpperCase()}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex items-center gap-2">
              <Icon name="EnvelopeIcon" size={16} className="text-text-secondary" />
              <span className="text-sm text-text-primary">{customer.email}</span>
            </div>

            <div className="flex items-center gap-2">
              <Icon name="PhoneIcon" size={16} className="text-text-secondary" />
              <span className="text-sm text-text-primary">{customer.phone}</span>
            </div>

            <div className="flex items-center gap-2">
              <Icon name="ClockIcon" size={16} className="text-text-secondary" />
              <span className="text-sm text-text-primary">Member for {customer.accountAge}</span>
            </div>

            <div className="flex items-center gap-2">
              <Icon name="ChartBarIcon" size={16} className="text-text-secondary" />
              <span className="text-sm text-text-primary">{customer.totalTransactions} transactions</span>
            </div>
          </div>

          <div className="pt-4 border-t border-border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-text-secondary">Average Transaction</p>
                <p className="text-lg font-semibold text-text-primary mt-1">
                  ${customer.averageTransaction.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm text-text-secondary">Customer Risk Score</p>
                <p className={`text-2xl font-bold mt-1 ${getRiskColor(customer.riskScore)}`}>
                  {(customer.riskScore * 100).toFixed(0)}%
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerProfilePanel;