import { RecurringTransaction } from "@/lib/recurring/recurring.types";

type BudgetRecurringProps = {
	budgetId: string;
};

function formatAmount(value: unknown): string {
	const n =
		typeof value === "number"
			? value
			: typeof value === "string"
				? Number(value)
				: Number(value);
	return new Intl.NumberFormat(undefined, {
		minimumFractionDigits: 2,
		maximumFractionDigits: 2,
	}).format(Number.isFinite(n) ? n : 0);
}

export function BudgetRecurring({ budgetId }: BudgetRecurringProps) {
	if (items.length === 0) {
		return (
			<section className="rounded-2xl border border-zinc-200 border-dashed p-6 text-center text-sm text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
				No recurring items overlap this period.
			</section>
		);
	}

	return (
		<section className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950/40">
			<h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
				Recurring
			</h2>
			<p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
				Scheduled items active during this budget window
			</p>

			<ul className="mt-6 divide-y divide-zinc-100 dark:divide-zinc-800">
				{items.map((item) => (
					<li
						key={item.id}
						className="flex flex-wrap items-baseline justify-between gap-2 py-3 first:pt-0"
					>
						<div>
							<p className="font-medium text-zinc-900 dark:text-zinc-100">
								{item.title}
							</p>
							<p className="text-xs text-zinc-500 dark:text-zinc-400">
								Day {item.dayOfMonth} · {item.type}
								{item.category ? ` · ${item.category.name}` : ""}
							</p>
						</div>
						<div className="flex items-center gap-4 w-20 justify-between">
							<div>
								<span className="tabular-nums text-sm font-medium text-zinc-800 dark:text-zinc-200">
									{formatAmount(item.payment?.amount)}
								</span>
								<div
									className={`${
										item.payment?.status !== "paid"
											? "text-amber-500"
											: "text-emerald-500"
									}`}
								>
									<span>{item.payment?.status || "unpaid"}</span>
								</div>
							</div>
							<div
								className={`h-1.5 w-1.5 rounded-full transition ${
									item.payment?.status !== "paid"
										? "bg-amber-500"
										: "bg-emerald-500"
								}`}
							></div>
						</div>
					</li>
				))}
			</ul>
		</section>
	);
}
