import { AddBudgetButton } from '@/components/budget/AddBudgetButton';
import { getAllBudgets } from '@/lib/budget/actions/getAllBudgets';
import Link from 'next/link';

export default async function BudgetsListPage() {
  const allBudgets = await getAllBudgets();

  if (!allBudgets.ok) {
    return (
      <main className="mx-auto max-w-4xl p-8">
        <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-red-600 dark:border-red-900 dark:bg-red-950/20 dark:text-red-400">
          Failed to load budgets.
        </div>
      </main>
    );
  }

  const budgets = allBudgets.data ?? [];

  return (
    <main className="mx-auto max-w-5xl p-8">
      <div className="mb-8 flex items-end justify-between">
        <div>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
            Budgets
          </h1>

          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
            Manage and browse all budget periods
          </p>
        </div>

        <AddBudgetButton />
      </div>

      {budgets.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-zinc-300 p-12 text-center dark:border-zinc-700">
          <p className="text-sm text-zinc-500 dark:text-zinc-400">No budgets yet</p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {budgets.map((budget) => (
            <Link
              key={budget.id}
              href={`/budgets/${budget.id}`}
              className="group rounded-2xl border border-zinc-200 bg-white p-5 transition hover:border-zinc-300 hover:shadow-sm dark:border-zinc-800 dark:bg-zinc-950/40 dark:hover:border-zinc-700"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="text-base font-semibold text-zinc-900 transition group-hover:text-zinc-700 dark:text-zinc-100 dark:group-hover:text-zinc-300">
                    {budget.title}
                  </h2>
                </div>

                <div className="rounded-full bg-zinc-100 px-2 py-1 text-[10px] font-medium uppercase tracking-wide text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400">
                  Budget
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-zinc-100 pt-4 dark:border-zinc-800">
                <span className="text-xs text-zinc-400">
                  Created {new Date(budget.createdAt).toLocaleDateString()}
                </span>

                <span className="text-sm font-medium text-zinc-900 transition group-hover:translate-x-0.5 dark:text-zinc-100">
                  Open →
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </main>
  );
}
