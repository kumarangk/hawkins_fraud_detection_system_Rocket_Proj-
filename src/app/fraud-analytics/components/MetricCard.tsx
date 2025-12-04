interface MetricCardProps {
  title: string;
  value: string | number;
  change?: number;
  icon: string;
  trend?: 'up' | 'down' | 'neutral';
  subtitle?: string;
}

const MetricCard = ({ title, value, change, icon, trend = 'neutral', subtitle }: MetricCardProps) => {
  const getTrendColor = () => {
    if (trend === 'up') return 'text-success';
    if (trend === 'down') return 'text-error';
    return 'text-text-secondary';
  };

  const getTrendIcon = () => {
    if (trend === 'up') return '↑';
    if (trend === 'down') return '↓';
    return '→';
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 shadow-sm hover:shadow-md transition-smooth">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <p className="text-sm font-medium text-text-secondary mb-1">{title}</p>
          <p className="text-3xl font-semibold text-text-primary">{value}</p>
          {subtitle && <p className="text-xs text-text-secondary mt-1">{subtitle}</p>}
        </div>
        <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg">
          <span className="text-2xl">{icon}</span>
        </div>
      </div>
      {change !== undefined && (
        <div className="flex items-center gap-1">
          <span className={`text-sm font-medium ${getTrendColor()}`}>
            {getTrendIcon()} {Math.abs(change)}%
          </span>
          <span className="text-xs text-text-secondary">vs last period</span>
        </div>
      )}
    </div>
  );
};

export default MetricCard;