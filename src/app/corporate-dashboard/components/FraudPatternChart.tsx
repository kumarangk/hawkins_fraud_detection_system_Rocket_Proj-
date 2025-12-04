'use client';

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface ChartDataPoint {
  hour: string;
  transactions: number;
  fraudulent: number;
}

interface FraudPatternChartProps {
  data: ChartDataPoint[];
}

const FraudPatternChart = ({ data }: FraudPatternChartProps) => {
  return (
    <div className="bg-card border border-border rounded-lg p-6 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-text-primary">Fraud Pattern Analysis</h3>
        <span className="text-xs text-text-secondary">Last 24 Hours</span>
      </div>
      <div className="w-full h-64" aria-label="Fraud Pattern Bar Chart">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
            <XAxis dataKey="hour" stroke="#6B7280" style={{ fontSize: '12px' }} />
            <YAxis stroke="#6B7280" style={{ fontSize: '12px' }} />
            <Tooltip
              contentStyle={{
                backgroundColor: '#FFFFFF',
                border: '1px solid #E5E7EB',
                borderRadius: '6px',
                fontSize: '12px',
              }}
            />
            <Legend wrapperStyle={{ fontSize: '12px' }} />
            <Bar dataKey="transactions" fill="#1E3A8A" name="Total Transactions" />
            <Bar dataKey="fraudulent" fill="#DC2626" name="Fraudulent" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default FraudPatternChart;