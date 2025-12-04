'use client';

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface FraudTrendData {
  month: string;
  fraudDetected: number;
  falsePositives: number;
  accuracy: number;
}

interface FraudTrendChartProps {
  data: FraudTrendData[];
}

const FraudTrendChart = ({ data }: FraudTrendChartProps) => {
  return (
    <ResponsiveContainer width="100%" height={350}>
      <LineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
        <XAxis 
          dataKey="month" 
          stroke="#6B7280"
          style={{ fontSize: '12px' }}
        />
        <YAxis 
          stroke="#6B7280"
          style={{ fontSize: '12px' }}
        />
        <Tooltip 
          contentStyle={{ 
            backgroundColor: '#FFFFFF', 
            border: '1px solid #E5E7EB',
            borderRadius: '6px',
            fontSize: '12px'
          }}
        />
        <Legend 
          wrapperStyle={{ fontSize: '12px' }}
        />
        <Line 
          type="monotone" 
          dataKey="fraudDetected" 
          stroke="#DC2626" 
          strokeWidth={2}
          name="Fraud Detected"
          dot={{ fill: '#DC2626', r: 4 }}
        />
        <Line 
          type="monotone" 
          dataKey="falsePositives" 
          stroke="#F59E0B" 
          strokeWidth={2}
          name="False Positives"
          dot={{ fill: '#F59E0B', r: 4 }}
        />
        <Line 
          type="monotone" 
          dataKey="accuracy" 
          stroke="#059669" 
          strokeWidth={2}
          name="Accuracy %"
          dot={{ fill: '#059669', r: 4 }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
};

export default FraudTrendChart;