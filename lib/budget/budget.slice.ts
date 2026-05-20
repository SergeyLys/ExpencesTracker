import { BudgetDetailDTO } from "./budget.types";

export type BudgetSlice = {
  allBudgets: BudgetDetailDTO['id'][];
  currentBudgets: BudgetDetailDTO[];

  setBudgets: (txs: BudgetDetailDTO['id'][]) => void;
  addBudgets: (tx: BudgetDetailDTO['id']) => void;
  setCurrentBudgets: (budgets: BudgetDetailDTO[]) => void;
};

export const createBudgetSlice = (set: any): BudgetSlice => ({
  allBudgets: [],
  currentBudgets: [],
  setBudgets: (budget) => {
    return set({ budget })
  },

  addBudgets: (tx) =>
    set((state: BudgetSlice) => ({
      allBudgets: [tx, ...state.allBudgets],
    })),

  setCurrentBudgets: (budgets) => {
    return set({ currentBudgets: budgets })
  },
});