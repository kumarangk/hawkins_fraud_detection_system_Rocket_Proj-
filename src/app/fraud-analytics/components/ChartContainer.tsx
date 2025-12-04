interface ChartContainerProps {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  actions?: React.ReactNode;
}

const ChartContainer = ({ title, subtitle, children, actions }: ChartContainerProps) => {
  return (
    <div className="bg-card border border-border rounded-lg shadow-sm">
      <div className="flex items-start justify-between p-6 border-b border-border">
        <div>
          <h3 className="text-lg font-semibold text-text-primary">{title}</h3>
          {subtitle && <p className="text-sm text-text-secondary mt-1">{subtitle}</p>}
        </div>
        {actions && <div className="flex items-center gap-2">{actions}</div>}
      </div>
      <div className="p-6">{children}</div>
    </div>
  );
};

export default ChartContainer;