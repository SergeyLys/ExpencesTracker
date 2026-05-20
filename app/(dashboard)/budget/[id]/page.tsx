import { BudgetClientPage } from "@/components/budget/BudgetClient";
import { getBudgetById } from "@/lib/budget/actions/get-budget-by-id";
import { getCategories } from "@/lib/category/get-all-categories";
import { AppStateProvider } from "@/providers/AppStateProvider";

type PageProps = {
	params: Promise<{ id: string }>;
};

export default async function BudgetByIdPage({ params }: PageProps) {
	const { id } = await params;
	const [result, categories] = await Promise.all([
		getBudgetById(id),
		getCategories(),
	]);
	if (!result.ok) {
		return (
			<main className="mx-auto max-w-5xl p-8">
				<p className="text-red-600 dark:text-red-400">{result.error}</p>
			</main>
		);
	}

	const budget = result.data;

	const serverState = {
		transactions: budget.transactions,
		recurring: budget.recurringDuringPeriod,
		categories: categories.data || [],
	};

	return (
		<AppStateProvider initialState={serverState}>
			<BudgetClientPage />
		</AppStateProvider>
	);
}
