import React from 'react';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip, Legend } from 'recharts';
import { FinanceSummary } from '../types';

interface FinanceChartProps {
  summary: FinanceSummary;
}

export const FinanceChart: React.FC<FinanceChartProps> = ({ summary }) => {
  // If savings are negative, we represent 0 in the chart to avoid rendering issues
  const safeSavings = Math.max(0, summary.savings);
  
  const data = [
    { name: 'Income', value: summary.totalIncome },
    { name: 'Expenses', value: summary.totalExpenses },
    { name: 'Savings', value: safeSavings },
  ];

  // Colors: Emerald (Income), Rose (Expenses), Blue (Savings)
  const COLORS = ['#10b981', '#ef4444', '#3b82f6'];

  const hasData = summary.totalIncome > 0 || summary.totalExpenses > 0;

  if (!hasData) {
    return (
      <div className="w-full h-full flex items-center justify-center text-slate-400 text-sm">
        No data to display yet
      </div>
    );
  }

  return (
    <ResponsiveContainer width="100%" height="100%">
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          innerRadius={60}
          outerRadius={80}
          paddingAngle={5}
          dataKey="value"
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} stroke="none" />
          ))}
        </Pie>
        <Tooltip 
            formatter={(value: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value)}
            contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
        />
        <Legend verticalAlign="bottom" height={36} iconType="circle" />
      </PieChart>
    </ResponsiveContainer>
  );
};