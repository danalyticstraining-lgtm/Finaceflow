import React from 'react';
import { FinanceSummary } from '../types';
import { ArrowUpIcon, ArrowDownIcon, PiggyBankIcon } from './Icons';

interface SummaryCardsProps {
  summary: FinanceSummary;
}

export const SummaryCards: React.FC<SummaryCardsProps> = ({ summary }) => {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-between h-32 relative overflow-hidden group hover:shadow-md transition-shadow">
        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <ArrowUpIcon className="w-16 h-16 text-emerald-500" />
        </div>
        <span className="text-slate-500 text-sm font-medium">Total Income</span>
        <div className="flex items-baseline gap-2">
           <span className="text-2xl font-bold text-slate-800">{formatCurrency(summary.totalIncome)}</span>
        </div>
        <div className="w-full bg-slate-100 h-1 mt-auto rounded-full overflow-hidden">
            <div className="h-full bg-emerald-500 w-full" />
        </div>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-between h-32 relative overflow-hidden group hover:shadow-md transition-shadow">
        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <ArrowDownIcon className="w-16 h-16 text-rose-500" />
        </div>
        <span className="text-slate-500 text-sm font-medium">Total Expenses</span>
        <div className="flex items-baseline gap-2">
           <span className="text-2xl font-bold text-slate-800">{formatCurrency(summary.totalExpenses)}</span>
        </div>
        <div className="w-full bg-slate-100 h-1 mt-auto rounded-full overflow-hidden">
            <div className="h-full bg-rose-500 w-full" />
        </div>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-between h-32 relative overflow-hidden group hover:shadow-md transition-shadow">
        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <PiggyBankIcon className="w-16 h-16 text-blue-500" />
        </div>
        <span className="text-slate-500 text-sm font-medium">Total Savings</span>
        <div className="flex items-baseline gap-2">
           <span className={`text-2xl font-bold ${summary.savings >= 0 ? 'text-slate-800' : 'text-rose-600'}`}>
             {formatCurrency(summary.savings)}
           </span>
        </div>
        <div className="w-full bg-slate-100 h-1 mt-auto rounded-full overflow-hidden">
            <div className={`h-full ${summary.savings >= 0 ? 'bg-blue-500' : 'bg-rose-500'} w-full`} />
        </div>
      </div>
    </div>
  );
};