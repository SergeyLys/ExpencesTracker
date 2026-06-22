'use server';

import prisma from '../../prisma';
import { BudgetTransaction } from '../transactions.types';
import { normalizeTransaction } from '../utils/normalizeTransaction';

export async function getTransactionByBudgetId(
  budgetId: string
): Promise<{ ok: true; data?: BudgetTransaction[] } | { ok: false; error: string; data?: [] }> {
  const transactions = await prisma.transaction.findMany({
    where: {
      periodId: budgetId,
    },
    include: {
      category: true,
    },
    orderBy: {
      createdAt: 'desc',
    },
  });

  if (!transactions.length) {
    return {
      ok: false,
      error: 'Transactions not found for this budget.',
      data: [],
    };
  }

  const result = transactions.map(normalizeTransaction);

  return {
    ok: true,
    data: result,
  };
}
