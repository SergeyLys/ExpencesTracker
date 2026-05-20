import { RecurringPayment as PrismaRecurringPayment } from "@/app/generated/prisma/client";
import { RecurringPayment } from "./payment.types";

export function normalizePayment(
  tx: PrismaRecurringPayment
): RecurringPayment {
  return {
    id: tx.id,
    recurringId: tx.recurringId,
    year: tx.year,
    month: tx.month,
    dueDate: tx.dueDate,
    amount: tx.amount.toNumber(),
    status: tx.status,
    createdAt: tx.createdAt
  };
}