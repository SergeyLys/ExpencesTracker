"use client";

import { BudgetTransactions } from "./budget-transactions";
import { BudgetRecurring } from "./budget-recurring";
import { BudgetHeader } from "./budget-header";
import { BudgetSummary } from "./budget-summary";
import { BudgetBalanceCard } from "./budget-balance-card";
import { BudgetChart } from "./budget-chart";
import { calculateSummary } from "@/lib/budget/calculate-summary";
import { useAppStore } from "@/lib/store/budget.store";
import { BudgetStats } from "./BudgetStats";

export function BudgetClientPage() {
	const currentBudget = useAppStore((s) => s.currentBudgets[0]);

	return (
		<main className="mx-auto max-w-5xl space-y-8 p-8">
			<BudgetHeader
				title={currentBudget.title}
				startsAt={currentBudget.startsAt}
				endsAt={currentBudget.endsAt}
			/>

			<BudgetStats budgetId={currentBudget.id} />

			<div className="grid gap-6 lg:grid-cols-2">
				<BudgetTransactions budgetId={currentBudget.id} />
				{/* <BudgetRecurring budgetId={currentBudget.id} /> */}
			</div>
		</main>
	);
}
