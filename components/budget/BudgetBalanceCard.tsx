import type { BudgetSummary } from '@/lib/budget/utils/calculateSummary';

function formatAmount(value: number): string {
  return new Intl.NumberFormat(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

type BudgetBalanceCardProps = {
  summary: BudgetSummary;
};

export function BudgetBalanceCard({ summary }: BudgetBalanceCardProps) {
  const positive = summary.balance >= 0;

  return (
    <div
      className={`rounded-2xl border p-6 ${
        positive ? 'border-emerald-500/30 bg-emerald-500/5' : 'border-rose-500/30 bg-rose-500/5'
      }`}
    >
      <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">Net balance</p>
      <p
        className={`mt-2 text-3xl font-semibold tracking-tight ${
          positive ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'
        }`}
      >
        {positive ? '+' : ''}
        {formatAmount(summary.balance)}
      </p>
      <p className="mt-3 text-xs text-zinc-500 dark:text-zinc-500">
        Income {formatAmount(summary.totalIncome)} minus expenses{' '}
        {formatAmount(summary.totalExpense)}
      </p>
    </div>
  );
}
