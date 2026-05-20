import { useBudgetTransactions } from "@/lib/transaction/hooks/useBudgetTransactions";
import { BudgetBalanceCard } from "./budget-balance-card";
import { BudgetChart } from "./budget-chart";
import { BudgetSummary } from "./budget-summary";
import { calculateSummary } from "@/lib/budget/calculate-summary";

type BudgetStatsProps = {
  budgetId: string;
};

export const BudgetStats = ({ budgetId }: BudgetStatsProps) => {
	const { transactions, isLoading, error } = useBudgetTransactions(budgetId);
	const summary = calculateSummary(transactions);

  	if (error) {
		return (
			<section className="rounded-xl border border-red-200 bg-red-50 p-4 text-red-600 dark:border-red-900 dark:bg-red-950/20 dark:text-red-400">
				Failed to load summary
			</section>
		);
	}

	return (
		<>
			<BudgetSummary summary={summary} isLoading={isLoading} />

      

			<div className="grid gap-6 lg:grid-cols-2">
				<BudgetBalanceCard summary={summary} />
				<BudgetChart summary={summary} />
			</div>
		</>
	);
};
