import { getAllBudgets } from '@/lib/budget/actions/getAllBudgets';
import { redirect } from 'next/navigation';

export default async function Home() {
  const allBudgets = await getAllBudgets();

  const now = new Date();

  const currentBudgets = allBudgets.data?.filter((budget) => {
    const startsAt = new Date(budget.startsAt);

    const startsBeforeNow = startsAt <= now;

    const hasNoEndDate = budget.endsAt === null;

    const endsAfterNow = budget.endsAt !== null && new Date(budget.endsAt) > now;

    return startsBeforeNow && (endsAfterNow || hasNoEndDate);
  });

  redirect(`/budgets/${currentBudgets[0].id}`);
}
