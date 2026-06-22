import { BudgetBalanceCard } from './BudgetBalanceCard';
import { BudgetChart } from './BudgetChart';
import { BudgetSummary } from './BudgetSummary';
import { calculateSummary } from '@/lib/budget/utils/calculateSummary';
import { useAppStore } from '@/store/AppStore';

export const BudgetStats = () => {
  const transactions = useAppStore((s) => s.transactions);
  const summary = calculateSummary(transactions);

  return (
    <>
      <BudgetSummary summary={summary} />

      <div className="grid gap-6 lg:grid-cols-2">
        <BudgetBalanceCard summary={summary} />
        <BudgetChart summary={summary} />
      </div>
    </>
  );
};
