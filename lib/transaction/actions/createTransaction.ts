'use server';

import { Prisma } from '@/app/generated/prisma/client';
import { normalizeTransaction } from '../utils/normalizeTransaction';
import { createRecurringPayment } from '@/lib/payment/actions/createPayment';
import { BudgetTransaction, SaveTransactionInput } from '../transactions.types';
import prisma from '@/lib/prisma';
import { validateTransactionInput } from '../utils/validateTransactionInput';
import { RecurringPayment } from '@/lib/payment/payment.types';

export type CreateTransactionResult =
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

export async function createTransaction(
  input: SaveTransactionInput
): Promise<CreateTransactionResult> {
  try {
    const validationError = validateTransactionInput(input);

    if (validationError) {
      return {
        ok: false,
        error: validationError,
      };
    }

    const parsedDate = new Date(input.date);

    const { transaction, payment } = await prisma.$transaction(async (tx) => {
      let payment: RecurringPayment | null = null;
      if (input.recurringTransactionId) {
        payment = await createRecurringPayment(tx, input, parsedDate);
      }

      const transaction = await tx.transaction.create({
        data: {
          periodId: input.periodId,
          amount: input.amount,
          type: input.type,
          date: parsedDate,
          categoryId: input.categoryId,
          recurringPaymentId: payment?.id ?? undefined,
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
        transaction: normalizeTransaction(transaction),
        payment,
      },
    };
  } catch (error) {
    console.error('createTransaction error:', error);

    if (error instanceof Prisma.PrismaClientKnownRequestError) {
      if (error.code === 'P2002') {
        return {
          ok: false,
          error: 'Recurring payment already exists for this month',
        };
      }
    }

    return {
      ok: false,
      error: 'Failed to create transaction',
    };
  }
}
