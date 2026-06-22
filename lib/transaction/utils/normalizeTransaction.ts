import { Prisma } from '@/app/generated/prisma/browser';
import { BudgetTransaction } from '../transactions.types';

export function normalizeTransaction(
  tx: Prisma.TransactionGetPayload<{ include: { category: true } }>
): BudgetTransaction {
  return {
    id: tx.id,

    amount: tx.amount.toNumber(),

    type: tx.type,

    date: tx.date,

    note: tx.note,

    periodId: tx.periodId,

    recurringPaymentId: tx.recurringPaymentId,

    category: tx.category
      ? {
          id: tx.category.id,
          name: tx.category.name,
        }
      : null,
  };
}
