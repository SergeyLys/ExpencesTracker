import { useQuery } from "@tanstack/react-query";

type BudgetHeaderProps = {
	title: string;
	startsAt: string;
	endsAt: string | null;
};

function formatRange(startsAt: string, endsAt: string | null): string {
	if (!endsAt) return `${startsAt} — ongoing`;
	return `${startsAt} — ${endsAt}`;
}

export function BudgetHeader({ title, startsAt, endsAt }: BudgetHeaderProps) {
  const { data: { data: budget } = {} } = useQuery({
		queryKey: ["budget", "current"],
		queryFn: async () => {
			const res = await fetch("/api/budgets/current");

			if (!res.ok) {
				throw new Error("Failed to load budget");
			}

			return res.json();
		},
		staleTime: 1000 * 60 * 30,
	});
	return (
		<header className="border-b border-zinc-200 pb-6 dark:border-zinc-800">
			<p className="text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
				Current budget
			</p>
			<h1 className="mt-1 text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
				{title}
			</h1>
			<p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
				{formatRange(startsAt, endsAt)}
			</p>
		</header>
	);
}
