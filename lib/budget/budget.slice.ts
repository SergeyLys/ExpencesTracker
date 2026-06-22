import { BudgetDetailDTO } from './budget.types';

export type BudgetSlice = {
  allBudgets: BudgetDetailDTO[];
  currentBudget: BudgetDetailDTO | null;
  setBudgets: (budgets: BudgetDetailDTO[]) => void;
};

export const createBudgetSlice = (set: any): BudgetSlice => ({
  allBudgets: [],

  currentBudget: null,

  setBudgets: (tx) =>
    set((state: BudgetSlice) => ({
      allBudgets: [tx, ...state.allBudgets],
    })),
});
