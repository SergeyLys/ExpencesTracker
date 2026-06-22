'use server';

import prisma from '@/lib/prisma';
import { normalizeTransaction } from '../utils/normalizeTransaction';
import { SaveTransactionInput, BudgetTransaction } from '../transactions.types';
import { validateTransactionInput } from '../utils/validateTransactionInput';
import { RecurringPayment } from '@/lib/payment/payment.types';
import { normalizePayment } from '@/lib/payment/normalizePayment';

export type UpdateTransactionInput = SaveTransactionInput & {
  id: string;
};

export type UpdateTransactionResult =
  | {
      ok: true;
      data: {
        transaction: BudgetTransaction;
        payment: RecurringPayment | null;
      };
    }
  | {
      ok: false;
      error: string;
    };

export async function updateTransaction(
  input: UpdateTransactionInput
): Promise<UpdateTransactionResult> {
  try {
    const validationError = validateTransactionInput(input);

    if (validationError) {
      return {
        ok: false,
        error: validationError,
      };
    }

    const result = await prisma.$transaction(async () => {
      let payment: RecurringPayment | null = null;
      console.log(input);
      if (input.recurringPaymentId) {
        const paymentResponse = await prisma.recurringPayment.update({
          where: {
            id: input.recurringPaymentId,
          },
          data: {
            amount: input.amount,
            type: input.type,
            date: new Date(input.date),
            categoryId: input.categoryId,
          },
        });
        payment = normalizePayment(paymentResponse);
      }

      const transaction = await prisma.transaction.update({
        where: {
          id: input.id,
        },
        data: {
          amount: input.amount,
          type: input.type,
          date: new Date(input.date),
          categoryId: input.categoryId,
        },
        include: {
          category: true,
        },
      });

      return {
        transaction,
        payment,
      };
    });

    return {
      ok: true,
      data: {
        transaction: normalizeTransaction(result.transaction),
        payment: result.payment,
      },
    };
  } catch (error) {
    console.error('updateTransaction error:', error);

    return {
      ok: false,
      error: 'Failed to update transaction',
    };
  }
}
