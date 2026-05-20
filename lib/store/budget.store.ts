import { create } from "zustand";
import { createTransactionsSlice, TransactionsSlice } from "../transaction/transaction.slice";
import { createRecurringSlice, RecurringSlice, } from "../recurring/recurring.slice";
import { BudgetSlice, createBudgetSlice } from "../budget/budget.slice";

export type AppStore = TransactionsSlice & RecurringSlice & BudgetSlice;

export const useAppStore = create<AppStore>()((set, get, api) => ({
  ...createBudgetSlice(set),
  ...createTransactionsSlice(set),
  ...createRecurringSlice(set, get),
}));