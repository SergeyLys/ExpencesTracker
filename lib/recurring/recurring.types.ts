import { Prisma } from "@/app/generated/prisma/client";
import { RecurringPayment } from "../payment/payment.types";

export type RecurringTransaction = Prisma.RecurringTransactionGetPayload<{
  include: { category: true, payments: true };
}> & { payment?: RecurringPayment };