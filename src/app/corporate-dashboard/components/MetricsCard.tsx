interface MetricsCardProps {
  title: string;
  value: string | number;
  change?: string;
  trend?: 'up' | 'down' | 'neutral';
  icon: string;
  iconColor: string;
}

const MetricsCard = ({ title, value, change, trend, icon, iconColor }: MetricsCardProps) => {
  const getTrendColor = () => {
    if (!trend) return 'text-text-secondary';
    return trend === 'up' ? 'text-success' : trend === 'down' ? 'text-error' : 'text-text-secondary';
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 shadow-sm hover:shadow-md transition-smooth">
      <div className="flex items-start justify-between mb-4">
        <div className={`flex items-center justify-center w-12 h-12 rounded-lg ${iconColor}`}>
          <span className="text-2xl">{icon}</span>
        </div>
        {change && (
          <span className={`text-sm font-medium ${getTrendColor()}`}>
            {change}
          </span>
        )}
      </div>
      <h3 className="text-sm font-medium text-text-secondary mb-1">{title}</h3>
      <p className="text-3xl font-semibold text-text-primary">{value}</p>
    </div>
  );
};

export default MetricsCard;