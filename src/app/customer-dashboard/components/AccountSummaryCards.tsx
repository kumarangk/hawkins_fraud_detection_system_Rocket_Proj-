import Icon from '@/components/ui/AppIcon';

interface AccountSummaryCardsProps {
  balance: number;
  pendingCount: number;
  securityStatus: 'secure' | 'warning' | 'alert';
}

const AccountSummaryCards = ({ balance, pendingCount, securityStatus }: AccountSummaryCardsProps) => {
  const getSecurityConfig = () => {
    switch (securityStatus) {
      case 'secure':
        return {
          icon: 'ShieldCheckIcon' as const,
          text: 'Secure',
          bgColor: 'bg-success/10',
          textColor: 'text-success',
          iconColor: 'text-success'
        };
      case 'warning':
        return {
          icon: 'ExclamationTriangleIcon' as const,
          text: 'Review Required',
          bgColor: 'bg-warning/10',
          textColor: 'text-warning',
          iconColor: 'text-warning'
        };
      case 'alert':
        return {
          icon: 'ExclamationCircleIcon' as const,
          text: 'Action Needed',
          bgColor: 'bg-error/10',
          textColor: 'text-error',
          iconColor: 'text-error'
        };
    }
  };

  const securityConfig = getSecurityConfig();

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
      <div className="bg-card border border-border rounded-lg p-6 shadow-sm hover:shadow-md transition-smooth">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-text-secondary">Account Balance</span>
          <Icon name="CurrencyDollarIcon" size={20} className="text-primary" variant="solid" />
        </div>
        <p className="text-3xl font-semibold text-text-primary">${balance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
        <p className="text-xs text-text-secondary mt-1">Available funds</p>
      </div>

      <div className="bg-card border border-border rounded-lg p-6 shadow-sm hover:shadow-md transition-smooth">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-text-secondary">Pending Transactions</span>
          <Icon name="ClockIcon" size={20} className="text-accent" variant="solid" />
        </div>
        <p className="text-3xl font-semibold text-text-primary">{pendingCount}</p>
        <p className="text-xs text-text-secondary mt-1">Awaiting processing</p>
      </div>

      <div className="bg-card border border-border rounded-lg p-6 shadow-sm hover:shadow-md transition-smooth">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-text-secondary">Security Status</span>
          <Icon name={securityConfig.icon} size={20} className={securityConfig.iconColor} variant="solid" />
        </div>
        <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-md ${securityConfig.bgColor} mt-2`}>
          <Icon name={securityConfig.icon} size={16} className={securityConfig.iconColor} variant="solid" />
          <span className={`text-sm font-medium ${securityConfig.textColor}`}>{securityConfig.text}</span>
        </div>
        <p className="text-xs text-text-secondary mt-2">Last checked: Today</p>
      </div>
    </div>
  );
};

export default AccountSummaryCards;