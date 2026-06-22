'use server';

import prisma from '@/lib/prisma';
import { BudgetTransaction } from '../transactions.types';

export async function removeTransaction(
  transaction: BudgetTransaction
): Promise<{ ok: true } | { ok: false; error: string }> {
  try {
    if (transaction.recurringPaymentId) {
      await prisma.recurringPayment.delete({
        where: {
          id: transaction.recurringPaymentId,
        },
      });
    }

    await prisma.transaction.delete({
      where: {
        id: transaction.id,
      },
    });

    return { ok: true };
  } catch (error) {
    console.log('\n\n\n');
    console.error('removeTransaction error:', error);
    console.log('\n\n\n');

    return {
      ok: false,
      error: 'Failed to remove transaction',
    };
  }
}
