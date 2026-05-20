import type { BudgetTransaction } from "./transactions.types";

export type TransactionsSlice = {
  transactions: BudgetTransaction[];

  setTransactions: (txs: BudgetTransaction[]) => void;
  addTransaction: (tx: BudgetTransaction) => void;
  updateTransaction: (id: string, patch: Partial<BudgetTransaction>) => void;
  removeTransaction: (id: string) => void;
};

export const createTransactionsSlice = (set: any): TransactionsSlice => ({
  transactions: [],

  setTransactions: (transactions) => {
    return set({ transactions })
  },

  addTransaction: (tx) =>
    set((state: TransactionsSlice) => ({
      transactions: [tx, ...state.transactions],
    })),

  updateTransaction: (id, patch) =>
    set((state: TransactionsSlice) => ({
      transactions: state.transactions.map((t) =>
        t.id === id ? { ...t, ...patch } : t
      ),
    })),

  removeTransaction: (id) =>
    set((state: TransactionsSlice) => ({
      transactions: state.transactions.filter((t) => t.id !== id),
    })),
});