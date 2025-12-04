interface HealthMetric {
  label: string;
  value: string;
  status: 'healthy' | 'warning' | 'critical';
}

interface SystemHealthIndicatorProps {
  metrics: HealthMetric[];
}

const SystemHealthIndicator = ({ metrics }: SystemHealthIndicatorProps) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'healthy':
        return 'bg-success text-success-foreground';
      case 'warning':
        return 'bg-warning text-warning-foreground';
      case 'critical':
        return 'bg-error text-error-foreground';
      default:
        return 'bg-secondary text-secondary-foreground';
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 shadow-sm">
      <h3 className="text-lg font-semibold text-text-primary mb-4">System Health</h3>
      <div className="space-y-3">
        {metrics.map((metric, index) => (
          <div key={index} className="flex items-center justify-between">
            <span className="text-sm text-text-secondary">{metric.label}</span>
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-text-primary">{metric.value}</span>
              <span className={`w-2 h-2 rounded-full ${getStatusColor(metric.status)}`}></span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SystemHealthIndicator;