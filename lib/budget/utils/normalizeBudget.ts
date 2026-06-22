import { BudgetPeriodGetPayload } from '@/app/generated/prisma/models';
import { BudgetDetailDTO } from '../budget.types';

export function normalizeBudget(budget: BudgetPeriodGetPayload<null>): BudgetDetailDTO {
  const opts: Intl.DateTimeFormatOptions = {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  };

  return {
    id: budget.id,
    startsAt: budget.startsAt.toLocaleDateString(undefined, opts),
    endsAt: budget.endsAt?.toLocaleDateString(undefined, opts) ?? null,
    title: budget.title,
  };
}
