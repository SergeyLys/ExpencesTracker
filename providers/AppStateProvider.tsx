"use client";

import { useState } from "react";
import { useAppStore } from "@/lib/store/budget.store";
import { BudgetSlice } from "@/lib/budget/budget.slice";
import { RecurringSlice } from "@/lib/recurring/recurring.slice";

export type AppServerState = Pick<
	BudgetSlice,
	"allBudgets" | "currentBudgets"
> & {
	recurringTransactions: RecurringSlice["recurringTransactions"];
};

export function AppStateProvider({
	initialState,
	children,
}: {
	initialState: AppServerState;
	children: React.ReactNode;
}) {
	useState(() => {
		useAppStore.setState((state) => ({
			...state,
			...initialState,
		}));

		return true;
	});

	return children;
}
