

interface RiskMetric {
  label: string;
  value: string;
  status: 'critical' | 'warning' | 'normal';
  icon: string;
}

interface RiskAssessmentSummaryProps {
  metrics: RiskMetric[];
}

const RiskAssessmentSummary = ({ metrics }: RiskAssessmentSummaryProps) => {
  const getStatusStyles = (status: string) => {
    switch (status) {
      case 'critical':
        return 'bg-error/10 text-error border-error/20';
      case 'warning':
        return 'bg-warning/10 text-warning border-warning/20';
      case 'normal':
        return 'bg-success/10 text-success border-success/20';
      default:
        return 'bg-muted text-text-secondary border-border';
    }
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {metrics.map((metric, index) => (
        <div
          key={index}
          className={`border rounded-lg p-4 ${getStatusStyles(metric.status)}`}
        >
          <div className="flex items-center gap-3 mb-2">
            <span className="text-2xl">{metric.icon}</span>
            <p className="text-sm font-medium">{metric.label}</p>
          </div>
          <p className="text-2xl font-bold">{metric.value}</p>
        </div>
      ))}
    </div>
  );
};

export default RiskAssessmentSummary;