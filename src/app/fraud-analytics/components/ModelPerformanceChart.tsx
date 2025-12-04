'use client';

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface ModelPerformanceData {
  confidenceRange: string;
  predictions: number;
  correct: number;
  incorrect: number;
}

interface ModelPerformanceChartProps {
  data: ModelPerformanceData[];
}

const ModelPerformanceChart = ({ data }: ModelPerformanceChartProps) => {
  return (
    <ResponsiveContainer width="100%" height={350}>
      <BarChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
        <XAxis 
          dataKey="confidenceRange" 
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
        <Bar 
          dataKey="correct" 
          fill="#059669" 
          name="Correct Predictions"
          radius={[4, 4, 0, 0]}
        />
        <Bar 
          dataKey="incorrect" 
          fill="#DC2626" 
          name="Incorrect Predictions"
          radius={[4, 4, 0, 0]}
        />
      </BarChart>
    </ResponsiveContainer>
  );
};

export default ModelPerformanceChart;