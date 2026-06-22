import { createSelector } from "reselect";
import { mapRecurringTransactions } from "../utils/mapRecurringTransactions";

export const selectRecurringWithCompletedPayment =
	createSelector(
		[
			(s) => s.recurringTransactions,
			(s) => s.transactions,
		],
		(recurring, txs) =>
			mapRecurringTransactions({
				recurringTransactions: recurring,
				allTransactions: txs,
			}),
	);