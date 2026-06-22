'use server';

import prisma from '@/lib/prisma';
import { BudgetDetailDTO, CreateBudgetInput } from '../budget.types';
import { normalizeBudget } from '../utils/normalizeBudget';

export type CreateBudgetResult =
  | {
      ok: true;
      data: BudgetDetailDTO;
    }
  | {
      ok: false;
      error: string;
    };

export async function createBudget(input: CreateBudgetInput): Promise<CreateBudgetResult> {
  try {
    const newBudget = await prisma.budgetPeriod.create({
      data: {
        title: input.title,
        startsAt: new Date(input.startsAt),
        endsAt: input.endsAt ? new Date(input.endsAt) : null,
      },
    });

    return {
      ok: true,
      data: normalizeBudget(newBudget),
    };
  } catch (error) {
    console.error('createBudget error:', error);

    return {
      ok: false,
      error: 'Failed to create budget',
    };
  }
}
