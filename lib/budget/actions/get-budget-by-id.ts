import type { Prisma } from "@/app/generated/prisma/client";
import prisma from "@/lib/prisma";
import { normalizeTransaction } from "../../transaction/normalizeTransaction";
import { normalizePayment } from "../../payment/normalizePayment";
import { GetBudgetByIdResult } from "../budget.types";

export const budgetInclude = {
  transactions: {
    orderBy: { date: "desc" as const },
    take: 200,
    include: { category: true },
  },
} satisfies Prisma.BudgetPeriodInclude;


export async function getBudgetById(id: string): Promise<GetBudgetByIdResult> {
  try {
    const budget = await prisma.budgetPeriod.findUnique({
      where: { id },
      include: budgetInclude,
    });

    if (!budget) {
      return { ok: false, error: "Budget period not found." };
    }

    const periodEnd = budget.endsAt ?? new Date("2099-12-31");

    const recurringDuringPeriod =
      await prisma.recurringTransaction.findMany({
        where: {
          AND: [
            { startDate: { lte: periodEnd } },
            {
              OR: [
                { endDate: null },
                { endDate: { gte: budget.startsAt } },
              ],
            },
          ],
        },
        orderBy: { dayOfMonth: "asc" },
        include: { category: true, payments: true },
      });

    const recurringResult = recurringDuringPeriod.map((recurring) => {
      const {payments, ...recurringData} = recurring;
      const recurringPaymentTransaction = payments.find((payment) => {
        return budget.transactions.find((tx) => tx.recurringPaymentId === payment.id);
      });

      return {
        ...recurringData,
        payments: [],
        payment: recurringPaymentTransaction ? normalizePayment(recurringPaymentTransaction) : undefined
      }
    });

    const opts: Intl.DateTimeFormatOptions = {
      month: "short",
      day: "numeric",
      year: "numeric",
    };

    return {
      ok: true,
      data: {
        id: budget.id,
        startsAt: budget.startsAt.toLocaleDateString(undefined, opts),
        endsAt: budget.endsAt?.toLocaleDateString(undefined, opts) ?? null,
        title: budget.title,

        transactions: budget.transactions.map(
          normalizeTransaction
        ),

        recurringDuringPeriod: recurringResult,
      },
    };
  } catch (e) {
    console.error("getBudgetById:", e);
    return { ok: false, error: "Failed to load budget." };
  }
}
