"use client";

import { useEffect, useRef, useState } from "react";
import { TransactionType } from "@/app/generated/prisma/enums";
import { cn } from "@/helpers/cn";
import { CategoriesDropdown } from "../categories/CategoriesDropdown";

type EditingTransaction = {
	id?: string;
	amount: string;
	category: string;
	date: string;
	type: TransactionType;
};

type TransactionCardProps = {
	transaction?: EditableTransaction;
	isNew?: boolean;
};

function toInputDate(date: Date) {
	return new Date(date).toISOString().split("T")[0];
}

type EditableTransaction = {
	id: string;
	amount: number;
	type: TransactionType;
	date: Date;
	note?: string | null;
	category?: {
		id: string;
		name: string;
	} | null;
};

type SaveState = "idle" | "saving" | "saved" | "error";

export function TransactionCard({ transaction, isNew }: TransactionCardProps) {
	const [transactionId, setTransactionId] = useState(transaction?.id);

	const initialDraft: EditingTransaction = {
		amount: transaction ? String(transaction.amount) : "",

		category: transaction?.category?.id ?? "",

		date: transaction ? toInputDate(transaction.date) : toInputDate(new Date()),

		type: transaction?.type ?? "expense",
	};

	const [draft, setDraft] = useState<EditingTransaction>(initialDraft);

	const lastSavedRef = useRef(JSON.stringify(initialDraft));

	const [saveState, setSaveState] = useState<SaveState>(
		transaction ? "saved" : "idle",
	);

	const debounceRef = useRef<NodeJS.Timeout | null>(null);

	async function persistTransaction(payload: EditingTransaction) {
		try {
			setSaveState("saving");

			// const result = await saveTransaction({
			// 	id: transactionId,

			// 	amount: Number(payload.amount),

			// 	category: payload.category,

			// 	date: payload.date,

			// 	type: payload.type,
			// });

			const result = await Promise.resolve({
				ok: false,
				data: {},
			});

			if (!result.ok) {
				setSaveState("error");

				return;
			}

			if (!transactionId) {
				setTransactionId(result?.data?.id);
			}

			lastSavedRef.current = JSON.stringify(payload);

			setSaveState("saved");
		} catch (error) {
			console.error(error);

			setSaveState("error");
		}
	}

	useEffect(() => {
		if (!draft.amount || !draft.category) {
			return;
		}

		const serialized = JSON.stringify(draft);

		if (serialized === lastSavedRef.current) {
			return;
		}

		if (debounceRef.current) {
			clearTimeout(debounceRef.current);
		}

		debounceRef.current = setTimeout(() => {
			void persistTransaction(draft);
		}, 700);

		return () => {
			if (debounceRef.current) {
				clearTimeout(debounceRef.current);
			}
		};
	}, [draft]);

	return (
		<div className="group rounded-xl border border-zinc-200 bg-white px-3 py-3 transition hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:border-zinc-700">
			<div className="flex flex-wrap items-center justify-between gap-3">
				<div className="min-w-0 flex-1">
					<div className="flex items-center gap-2">
						<div className="rounded-md border border-zinc-200 bg-zinc-50 px-2 py-1 text-xs text-zinc-700 outline-none transition focus:border-zinc-400 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300">
							<CategoriesDropdown
								value={draft.category}
								onChange={(value) =>
									setDraft((prev) => ({ ...prev, category: value }))
								}
							></CategoriesDropdown>
						</div>

						<select
							value={draft.type}
							onChange={(e) =>
								setDraft((prev) => ({
									...prev,
									type: e.target.value as TransactionType,
								}))
							}
							className="rounded-md border border-zinc-200 bg-zinc-50 px-2 py-1 text-xs text-zinc-700 outline-none transition focus:border-zinc-400 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300"
						>
							<option value="expense">expense</option>

							<option value="income">income</option>
						</select>
					</div>

					<div className="mt-2 flex items-center gap-2">
						<input
							type="date"
							value={draft.date}
							onChange={(e) =>
								setDraft((prev) => ({
									...prev,
									date: e.target.value,
								}))
							}
							className="bg-transparent text-xs text-zinc-500 outline-none dark:text-zinc-400"
						/>
					</div>
				</div>

				<div className="shrink-0">
					<input
						type="number"
						step="0.01"
						value={draft.amount}
						onChange={(e) =>
							setDraft((prev) => ({
								...prev,
								amount: e.target.value,
							}))
						}
						placeholder="0.00"
						className={cn(
							"w-24 bg-transparent text-right text-sm font-semibold tabular-nums outline-none placeholder:text-zinc-400",
							draft.type === "income"
								? "text-emerald-600 dark:text-emerald-400"
								: "text-red-600 dark:text-red-400",
						)}
					/>
				</div>

				<div className="flex items-center gap-2">
					<div
						className={cn(
							"h-2 w-2 rounded-full transition",
							saveState === "idle" && "bg-zinc-400",
							saveState === "saving" && "bg-amber-500 animate-pulse",
							saveState === "saved" && "bg-emerald-500",
							saveState === "error" && "bg-red-500",
						)}
					/>
				</div>
			</div>
		</div>
	);
}
