'use client';

import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

interface ProgressDataPoint {
  date: string;
  score: number;
  hydration: number;
  texture: number;
}

interface ProgressChartProps {
  data: ProgressDataPoint[];
}

const ProgressChart = ({ data }: ProgressChartProps) => {
  return (
    <div className="bg-card rounded-lg shadow-soft p-6">
      <h2 className="text-lg font-headline font-semibold text-foreground mb-6">Progress Over Time</h2>
      
      <div className="w-full h-80" aria-label="Skin health progress line chart">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E8DDD4" />
            <XAxis 
              dataKey="date" 
              stroke="#6B6560"
              style={{ fontSize: '12px', fontFamily: 'var(--font-body)' }}
            />
            <YAxis 
              stroke="#6B6560"
              style={{ fontSize: '12px', fontFamily: 'var(--font-body)' }}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#FFFFFF', 
                border: '1px solid #E8DDD4',
                borderRadius: '8px',
                fontFamily: 'var(--font-body)'
              }}
            />
            <Legend 
              wrapperStyle={{ 
                fontFamily: 'var(--font-body)',
                fontSize: '14px'
              }}
            />
            <Line 
              type="monotone" 
              dataKey="score" 
              stroke="#C4A484" 
              strokeWidth={2}
              name="Overall Score"
              dot={{ fill: '#C4A484', r: 4 }}
            />
            <Line 
              type="monotone" 
              dataKey="hydration" 
              stroke="#7B9B7D" 
              strokeWidth={2}
              name="Hydration"
              dot={{ fill: '#7B9B7D', r: 4 }}
            />
            <Line 
              type="monotone" 
              dataKey="texture" 
              stroke="#B8856B" 
              strokeWidth={2}
              name="Texture"
              dot={{ fill: '#B8856B', r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default ProgressChart;