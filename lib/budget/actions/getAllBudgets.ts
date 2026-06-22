import type { Prisma } from "@/app/generated/prisma/client";
import prisma from "@/lib/prisma";

export const budgetInclude = {
  transactions: {
    orderBy: { date: "desc" as const },
    take: 200,
    include: { category: true },
  },
} satisfies Prisma.BudgetPeriodInclude;


export async function getAllBudgets() {
  try {
    const budgets = await prisma.budgetPeriod.findMany();

    if (!budgets.length) {
      return { ok: false, error: "Budgets not found.", data: [] };
    }

    const opts: Intl.DateTimeFormatOptions = {
      month: "short",
      day: "numeric",
      year: "numeric",
    };

    return {
      ok: true,
      data: budgets.map((budget) => ({
        ...budget,
        startsAt: budget.startsAt.toLocaleDateString(undefined, opts),
        endsAt: budget.endsAt?.toLocaleDateString(undefined, opts) ?? null,
      })).sort(
        (a, b) =>
          new Date(b.startsAt).getTime() -
          new Date(a.startsAt).getTime(),
      ),
    };
  } catch (e) {
    console.error("getAllBudgets:", e);
    return { ok: false, error: "Failed to load budgets.", data: [] };
  }
}
