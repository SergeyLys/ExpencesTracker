import { Prisma } from '@/app/generated/prisma/client';
import { SaveTransactionInput } from '@/lib/transaction/transactions.types';
import { normalizePayment } from '../normalizePayment';

export async function createRecurringPayment(
  tx: Prisma.TransactionClient,
  input: SaveTransactionInput,
  parsedDate: Date
) {
  if (!input.recurringTransactionId) {
    return null;
  }

  const recurring = await tx.recurringTransaction.findUnique({
    where: {
      id: input.recurringTransactionId,
    },
  });

  if (!recurring) {
    throw new Error('Recurring transaction not found');
  }

  const payment = await tx.recurringPayment.create({
    data: {
      recurringId: recurring.id,
      year: parsedDate.getFullYear(),
      month: parsedDate.getMonth() + 1,
      dueDate: parsedDate,
      amount: input.amount,
      status: 'paid',
    },
  });

  return normalizePayment(payment);
}
