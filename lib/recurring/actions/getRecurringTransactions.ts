"use server";

import prisma from "../../prisma";
import { RecurringTransaction } from "../recurring.types";
import { normalizeRecurringTransaction } from "../utils/normalizeRecurringTransaction";

export async function getRecurringTransactions(): Promise<{ok: true; data?: RecurringTransaction[]} | {ok: false; error: string, data?: []}> {

	const recurringTransactions =
      await prisma.recurringTransaction.findMany({
        orderBy: { dayOfMonth: "asc" },
        include: { category: true, payments: true },
      });

  if (!recurringTransactions.length) {
    return {
      ok: false,
      error: "Transactions not found for this budget.",
      data: [],
    };
  }

	return {
		ok: true,
		data: recurringTransactions.map(normalizeRecurringTransaction),
	};
}