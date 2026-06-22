import type { TransactionType } from "@/app/generated/prisma/enums";

export type TransactionForSummary = {
  amount: unknown;
  type: TransactionType;
};

export type BudgetSummary = {
  totalIncome: number;
  totalExpense: number;
  balance: number;
  incomeCount: number;
  expenseCount: number;
};

function toNumber(amount: unknown): number {
  if (typeof amount === "number" && Number.isFinite(amount)) return amount;
  if (typeof amount === "string") return Number(amount) || 0;
  if (amount !== null && typeof amount === "object" && "toNumber" in amount) {
    const n = (amount as { toNumber: () => number }).toNumber();
    return Number.isFinite(n) ? n : 0;
  }
  return Number(amount) || 0;
}

export function calculateSummary(
  transactions: TransactionForSummary[],
): BudgetSummary {
  let totalIncome = 0;
  let totalExpense = 0;
  let incomeCount = 0;
  let expenseCount = 0;

  for (const t of transactions) {
    const n = toNumber(t.amount);
    if (t.type === "income") {
      totalIncome += n;
      incomeCount++;
    } else {
      totalExpense += n;
      expenseCount++;
    }
  }

  return {
    totalIncome,
    totalExpense,
    balance: totalIncome - totalExpense,
    incomeCount,
    expenseCount,
  };
}
