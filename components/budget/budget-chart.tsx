import type { BudgetSummary } from "@/lib/budget/calculate-summary";

type BudgetChartProps = {
  summary: BudgetSummary;
};

function formatAmount(value: number): string {
  return new Intl.NumberFormat(undefined, {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
}

export function BudgetChart({ summary }: BudgetChartProps) {
  const max = Math.max(summary.totalIncome, summary.totalExpense, 1);
  const incomePct = (summary.totalIncome / max) * 100;
  const expensePct = (summary.totalExpense / max) * 100;

  return (
    <div className="rounded-2xl border border-zinc-200 bg-zinc-50/80 p-6 dark:border-zinc-800 dark:bg-zinc-950/40">
      <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
        Income vs expenses
      </h2>
      <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
        Totals for this budget period
      </p>

      <div className="mt-6 space-y-5">
        <div>
          <div className="mb-1 flex justify-between text-xs text-zinc-600 dark:text-zinc-400">
            <span>Income</span>
            <span className="font-medium text-emerald-600 dark:text-emerald-400">
              {formatAmount(summary.totalIncome)}
            </span>
          </div>
          <div className="h-2.5 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
            <div
              className="h-full rounded-full bg-emerald-500 transition-[width] duration-500"
              style={{ width: `${incomePct}%` }}
            />
          </div>
        </div>

        <div>
          <div className="mb-1 flex justify-between text-xs text-zinc-600 dark:text-zinc-400">
            <span>Expenses</span>
            <span className="font-medium text-rose-600 dark:text-rose-400">
              {formatAmount(summary.totalExpense)}
            </span>
          </div>
          <div className="h-2.5 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
            <div
              className="h-full rounded-full bg-rose-500 transition-[width] duration-500"
              style={{ width: `${expensePct}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
