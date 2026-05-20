"use server";

import { Prisma, TransactionType } from "@/app/generated/prisma/client";
import prisma from "../../prisma";
import { BudgetTransaction } from "../transactions.types";
import { normalizeTransaction } from "../normalizeTransaction";


export async function getTransactionByBudgetId(
	budgetId: string,
): Promise<{ok: true; data?: BudgetTransaction[]} | {ok: false; error: string, data?: []}> {

	const transactions = await prisma.transaction.findMany({
		where: {
			periodId: budgetId,
		},
    include: {
      category: true,
    },
	});

  if (!transactions.length) {
    return {
      ok: false,
      error: "Transactions not found for this budget.",
      data: [],
    };
  }

  const result = transactions.map(normalizeTransaction);

	return {
		ok: true,
		data: result,
	};
}