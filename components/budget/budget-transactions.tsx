"use client";

import { TransactionCard } from "./transaction-card";
import { useBudgetTransactions } from "@/lib/transaction/hooks/useBudgetTransactions";

type BudgetTransactionsProps = {
	budgetId: string;
};

export function BudgetTransactions({ budgetId }: BudgetTransactionsProps) {
	const { transactions, isLoading, error } = useBudgetTransactions(budgetId);
	return (
		<section className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950/40">
			<div className="flex items-start justify-between gap-4">
				<div>
					<h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
						Transactions
					</h2>

					<p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
						Latest {transactions.length} in this budget
					</p>
				</div>
			</div>

			<ul className="mt-6">
				<li className="pt-3">
					<TransactionCard isNew />
				</li>
				{transactions.map((tx) => (
					<li key={tx.id} className="py-3 first:pt-0">
						<TransactionCard transaction={tx} />
					</li>
				))}
			</ul>
		</section>
	);
}
