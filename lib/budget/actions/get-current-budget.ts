import prisma from "@/lib/prisma";
import { getBudgetById } from "./get-budget-by-id";
import { BudgetDetailWithRecurring } from "../budget.types";

export type GetCurrentBudgetResult =
  | { ok: true; data: BudgetDetailWithRecurring }
  | { ok: false; error: string, data: null }
  | { ok: true; data: null };

export async function getCurrentBudget(): Promise<GetCurrentBudgetResult> {
  try {
    const now = new Date();
    const currentPeriod = await prisma.budgetPeriod.findFirst({
      where: {
        startsAt: {
          lte: now,
        },
        OR: [
          {
            endsAt: {
              gt: now,
            },
          },
          {
            endsAt: null,
          },
        ],
      },
      orderBy: {
        startsAt: "desc",
      },
      select: {
        id: true,
      },
    });

    if (!currentPeriod) {
      return { ok: true, data: null };
    }

    const detail = await getBudgetById(currentPeriod.id);

    if (!detail.ok) return { ok: false, error: detail.error, data: null };

    return { ok: true, data: detail.data };
  } catch (e) {
    console.error("getCurrentBudget:", e);
    return { ok: false, error: "Failed to load current budget.", data: null };
  }
}
