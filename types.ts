export type TransactionType = 'income' | 'expense';

export interface Transaction {
  id: string;
  type: TransactionType;
  amount: number;
  description: string;
  date: string;
}

export interface FinanceSummary {
  totalIncome: number;
  totalExpenses: number;
  savings: number;
}