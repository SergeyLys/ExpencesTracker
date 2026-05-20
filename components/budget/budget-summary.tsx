import {
	calculateSummary,
	type BudgetSummary,
} from "@/lib/budget/calculate-summary";
import { useBudgetTransactions } from "@/lib/transaction/hooks/useBudgetTransactions";

type BudgetSummaryProps = {
	summary: BudgetSummary;
  isLoading: boolean;
};

function formatAmount(value: number): string {
	return new Intl.NumberFormat(undefined, {
		minimumFractionDigits: 2,
		maximumFractionDigits: 2,
	}).format(value);
}

function SummarySkeleton() {
	return (
		<>
			{Array.from({ length: 3 }).map((_, i) => (
				<div
					key={i}
					className="h-24 animate-pulse rounded-xl bg-zinc-200 dark:bg-zinc-800"
				/>
			))}
		</>
	);
}

export function BudgetSummary({ summary, isLoading }: BudgetSummaryProps) {

	if (isLoading) {
		return (
			<section className="grid gap-4 sm:grid-cols-3">
				<SummarySkeleton />
			</section>
		);
	}

	return (
		<section className="grid gap-4 sm:grid-cols-3">
			<div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950/40">
				<p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
					Income
				</p>
				<p className="mt-1 text-lg font-semibold text-emerald-600 dark:text-emerald-400">
					{formatAmount(summary.totalIncome)}
				</p>
				<p className="mt-1 text-xs text-zinc-500">
					{summary.incomeCount} transactions
				</p>
			</div>

			<div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950/40">
				<p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
					Expenses
				</p>
				<p className="mt-1 text-lg font-semibold text-rose-600 dark:text-rose-400">
					{formatAmount(summary.totalExpense)}
				</p>
				<p className="mt-1 text-xs text-zinc-500">
					{summary.expenseCount} transactions
				</p>
			</div>

			<div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950/40">
				<p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
					Net
				</p>
				<p
					className={`mt-1 text-lg font-semibold ${
						summary.balance >= 0
							? "text-emerald-600 dark:text-emerald-400"
							: "text-rose-600 dark:text-rose-400"
					}`}
				>
					{summary.balance >= 0 ? "+" : ""}
					{formatAmount(summary.balance)}
				</p>
				<p className="mt-1 text-xs text-zinc-500">After expenses</p>
			</div>
		</section>
	);
}
