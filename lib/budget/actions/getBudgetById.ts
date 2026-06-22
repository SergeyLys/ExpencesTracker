import prisma from '@/lib/prisma';
import { BudgetDetailDTO } from '../budget.types';
import { normalizeBudget } from '../utils/normalizeBudget';

export async function getBudgetById(
  id: string
): Promise<{ ok?: boolean; data: BudgetDetailDTO | null; error?: string }> {
  try {
    const budget = await prisma.budgetPeriod.findUnique({
      where: { id },
    });

    if (!budget) {
      return { ok: false, error: 'Budget period not found.', data: null };
    }

    return {
      ok: true,
      data: normalizeBudget(budget),
    };
  } catch (e) {
    console.error('getBudgetById:', e);
    return { ok: false, error: 'Failed to load budget.', data: null };
  }
}
