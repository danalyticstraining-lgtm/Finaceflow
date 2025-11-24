import React, { useState, useEffect, useMemo } from 'react';
import { Transaction, TransactionType } from './types';
import { SummaryCards } from './components/SummaryCards';
import { FinanceChart } from './components/FinanceChart';
import { TransactionList } from './components/TransactionList';
import { TransactionForm } from './components/TransactionForm';
import { Modal } from './components/Modal';
import { PlusIcon, MinusIcon, WalletIcon } from './components/Icons';

const LOCAL_STORAGE_KEY = 'finance_tracker_transactions';

const App: React.FC = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState<TransactionType>('income');

  // Load from LocalStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (saved) {
      try {
        setTransactions(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse transactions", e);
      }
    }
  }, []);

  // Save to LocalStorage whenever transactions change
  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(transactions));
  }, [transactions]);

  const addTransaction = (transaction: Omit<Transaction, 'id' | 'date'>) => {
    const newTransaction: Transaction = {
      ...transaction,
      id: crypto.randomUUID(),
      date: new Date().toISOString(),
    };
    setTransactions(prev => [newTransaction, ...prev]);
    setIsModalOpen(false);
  };

  const deleteTransaction = (id: string) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
  };

  const openModal = (type: TransactionType) => {
    setModalType(type);
    setIsModalOpen(true);
  };

  const summary = useMemo(() => {
    const income = transactions
      .filter(t => t.type === 'income')
      .reduce((acc, curr) => acc + curr.amount, 0);
    const expenses = transactions
      .filter(t => t.type === 'expense')
      .reduce((acc, curr) => acc + curr.amount, 0);
    return {
      totalIncome: income,
      totalExpenses: expenses,
      savings: income - expenses,
    };
  }, [transactions]);

  return (
    <div className="min-h-screen pb-24 md:pb-12 px-4 md:px-8 py-8 max-w-7xl mx-auto">
      <header className="mb-8">
        <div className="flex items-center gap-3 text-slate-800 mb-2">
          <div className="p-2 bg-primary/10 rounded-lg text-primary">
            <WalletIcon className="w-8 h-8" />
          </div>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight">FinanceFlow</h1>
        </div>
        <p className="text-slate-500">Track your monthly financial health</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Stats & Chart */}
        <div className="lg:col-span-2 space-y-8">
          <SummaryCards summary={summary} />
          
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-slate-800">Analytics</h2>
            </div>
            <div className="h-[300px] w-full">
              <FinanceChart summary={summary} />
            </div>
          </div>
        </div>

        {/* Right Column: Recent Transactions */}
        <div className="lg:col-span-1">
          <TransactionList transactions={transactions} onDelete={deleteTransaction} />
        </div>
      </div>

      {/* Sticky Action Buttons (Mobile First) */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 flex gap-4 bg-white/90 backdrop-blur-md p-2 rounded-full shadow-lg border border-slate-200 z-40">
        <button
          onClick={() => openModal('income')}
          className="flex items-center gap-2 px-6 py-3 bg-emerald-500 hover:bg-emerald-600 text-white rounded-full font-medium transition-colors shadow-sm"
        >
          <PlusIcon className="w-5 h-5" />
          <span className="hidden sm:inline">Add Income</span>
          <span className="sm:hidden">Income</span>
        </button>
        <button
          onClick={() => openModal('expense')}
          className="flex items-center gap-2 px-6 py-3 bg-rose-500 hover:bg-rose-600 text-white rounded-full font-medium transition-colors shadow-sm"
        >
          <MinusIcon className="w-5 h-5" />
          <span className="hidden sm:inline">Add Expense</span>
          <span className="sm:hidden">Expense</span>
        </button>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={`Add ${modalType === 'income' ? 'Income' : 'Expense'}`}>
        <TransactionForm
          type={modalType}
          onSubmit={addTransaction}
          onCancel={() => setIsModalOpen(false)}
        />
      </Modal>
    </div>
  );
};

export default App;