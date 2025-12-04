'use client';

import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ZAxis } from 'recharts';

interface PatternClusterData {
  transactionAmount: number;
  riskScore: number;
  frequency: number;
  category: string;
}

interface PatternClusteringChartProps {
  data: PatternClusterData[];
}

const PatternClusteringChart = ({ data }: PatternClusteringChartProps) => {
  return (
    <ResponsiveContainer width="100%" height={350}>
      <ScatterChart margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
        <XAxis 
          type="number" 
          dataKey="transactionAmount" 
          name="Transaction Amount"
          stroke="#6B7280"
          style={{ fontSize: '12px' }}
          label={{ value: 'Transaction Amount ($)', position: 'insideBottom', offset: -5, style: { fontSize: '12px' } }}
        />
        <YAxis 
          type="number" 
          dataKey="riskScore" 
          name="Risk Score"
          stroke="#6B7280"
          style={{ fontSize: '12px' }}
          label={{ value: 'Risk Score', angle: -90, position: 'insideLeft', style: { fontSize: '12px' } }}
        />
        <ZAxis type="number" dataKey="frequency" range={[50, 400]} name="Frequency" />
        <Tooltip 
          cursor={{ strokeDasharray: '3 3' }}
          contentStyle={{ 
            backgroundColor: '#FFFFFF', 
            border: '1px solid #E5E7EB',
            borderRadius: '6px',
            fontSize: '12px'
          }}
        />
        <Scatter 
          name="Transaction Patterns" 
          data={data} 
          fill="#1E3A8A"
          fillOpacity={0.6}
        />
      </ScatterChart>
    </ResponsiveContainer>
  );
};

export default PatternClusteringChart;