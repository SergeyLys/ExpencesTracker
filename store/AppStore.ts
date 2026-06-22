import { create } from 'zustand';
import { createTransactionsSlice, TransactionsSlice } from '../lib/transaction/transaction.slice';
import { createRecurringSlice, RecurringSlice } from '../lib/recurring/recurring.slice';
import { BudgetSlice, createBudgetSlice } from '../lib/budget/budget.slice';
import { devtools } from 'zustand/middleware';

export type AppStore = TransactionsSlice & RecurringSlice & BudgetSlice;

export const useAppStore = create<AppStore>()(
  devtools(
    (set, get, api) => ({
      ...createBudgetSlice(set),
      ...createTransactionsSlice(set),
      ...createRecurringSlice(set, get),
    }),
    {
      name: 'AppStore',
    }
  )
);
