import { useAppStore } from '@/store/AppStore';
import { ChevronLeft } from 'lucide-react';
import Link from 'next/dist/client/link';
import { AddBudgetButton } from './AddBudgetButton';

function formatRange(startsAt: string, endsAt: string | null) {
  return `${startsAt} — ${endsAt ?? 'ongoing'}`;
}

export function BudgetHeader() {
  const currentBudget = useAppStore((s) => s.currentBudget);

  if (!currentBudget) {
    return (
      <main className="mx-auto max-w-5xl p-8">
        <div className="rounded-2xl border border-zinc-200 bg-white p-12 text-center dark:border-zinc-800 dark:bg-zinc-950">
          <p className="text-sm text-zinc-500 dark:text-zinc-400">No budget found</p>
        </div>
      </main>
    );
  }

  const { title, startsAt, endsAt } = currentBudget;

  return (
    <header className="border-b border-zinc-200 pb-6 dark:border-zinc-800">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <Link
            href="/budgets"
            className="inline-flex items-center gap-1 text-xs font-medium uppercase tracking-wide text-zinc-500 transition hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
            <span>All budgets</span>
          </Link>

          <h1 className="mt-1 text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
            {title}
          </h1>

          {/* <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
            {formatRange(startsAt, endsAt)}
          </p> */}
        </div>

        <div className="flex items-center flex-col gap-2 self-start sm:self-center">
          <AddBudgetButton />
        </div>
      </div>
    </header>
  );
}
