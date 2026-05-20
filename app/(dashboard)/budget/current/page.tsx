import { BudgetClientPage } from "@/components/budget/BudgetClient";
import { getAllBudgets } from "@/lib/budget/actions/get-all-budgets";
import { getCurrentBudget } from "@/lib/budget/actions/get-current-budget";
import { AppStateProvider } from "@/providers/AppStateProvider";

export default async function CurrentBudgetPage() {
	// if (!result.ok) {
	// 	return (
	// 		<main className="mx-auto max-w-5xl p-8">
	// 			<p className="text-red-600 dark:text-red-400">{result.error}</p>
	// 		</main>
	// 	);
	// }

	// if (result.data === null) {
	// 	return (
	// 		<main className="mx-auto max-w-5xl p-8">
	// 			<h1 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
	// 				Budget
	// 			</h1>
	// 			<p className="mt-2 text-zinc-600 dark:text-zinc-400">
	// 				No budget periods yet.
	// 			</p>
	// 		</main>
	// 	);
	// }

	return <BudgetClientPage />;
}
