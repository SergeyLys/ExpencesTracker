"use client";

import { BudgetTransactions } from "./BudgetTransactions";
import { BudgetRecurring } from "./BudgetRecurring";
import { BudgetHeader } from "./BudgetHeader";
import { BudgetStats } from "./BudgetStats";

export function BudgetClientPage() {
	return (
		<main className="mx-auto max-w-5xl space-y-8 p-8">
			<BudgetHeader />

			<BudgetStats />

			<div className="grid gap-6 lg:grid-cols-2">
				<BudgetTransactions />
				<BudgetRecurring />
			</div>
		</main>
	);
}
