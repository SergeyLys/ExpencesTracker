'use client';

import { useAppStore } from '@/store/AppStore';
import { TransactionCard } from './TransactionCard';
import { useCallback } from 'react';
import { BudgetTransaction } from '@/lib/transaction/transactions.types';

export function BudgetTransactions() {
  const budgetId = useAppStore((s) => s.currentBudget?.id);
  const transactions = useAppStore((s) => s.transactions);
  const addTransaction = useAppStore((s) => s.addTransaction);
  const updateTransaction = useAppStore((s) => s.updateTransaction);
  const removeTransaction = useAppStore((s) => s.removeTransaction);
  const removeRecurringPayment = useAppStore((s) => s.removeRecurringPayment);
  const updateRecurringPayment = useAppStore((s) => s.updateRecurringPayment);

  const handleSaveTransaction = useCallback(
    (transaction: BudgetTransaction) => {
      if (transactions.find((t) => t.id === transaction.id)) {
        updateTransaction(transaction.id, transaction);
        if (transaction.recurringPaymentId) {
          updateRecurringPayment(transaction.recurringPaymentId, {
            amount: transaction.amount,
          });
        }
      } else {
        addTransaction(transaction);
      }
    },
    [transactions, updateTransaction, updateRecurringPayment, addTransaction]
  );

  const handleDeleteTransaction = useCallback(
    (transaction: BudgetTransaction) => {
      removeTransaction(transaction.id);

      if (transaction.recurringPaymentId) {
        removeRecurringPayment(transaction.recurringPaymentId);
      }
    },
    [removeTransaction, removeRecurringPayment]
  );

  return (
    <section className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950/40">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">Transactions</h2>

          <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
            Latest {transactions.length} in this budget
          </p>
        </div>
      </div>

      <ul className="mt-6">
        <li className="pt-3">
          <TransactionCard budgetId={budgetId} onSave={handleSaveTransaction} />
        </li>
        {transactions.map((tx: BudgetTransaction) => (
          <li key={tx.id} className="py-3 first:pt-0">
            <TransactionCard
              transaction={tx}
              onSave={handleSaveTransaction}
              onDelete={handleDeleteTransaction}
              budgetId={budgetId}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
