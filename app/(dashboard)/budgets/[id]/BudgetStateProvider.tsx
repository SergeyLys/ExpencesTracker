'use client';

import { useState } from 'react';
import { useAppStore } from '@/store/AppStore';
import { BudgetSlice } from '@/lib/budget/budget.slice';
import { RecurringSlice } from '@/lib/recurring/recurring.slice';
import { TransactionsSlice } from '@/lib/transaction/transaction.slice';

export type BudgetServerState = {
  recurringTransactions: RecurringSlice['recurringTransactions'];
  transactions: TransactionsSlice['transactions'];
  currentBudget: BudgetSlice['currentBudget'];
};

export function BudgetStateProvider({
  initialState,
  children,
}: {
  initialState: BudgetServerState;
  children: React.ReactNode;
}) {
  useState(() => {
    useAppStore.setState((state) => ({
      ...state,
      ...initialState,
    }));

    return true;
  });

  return children;
}
