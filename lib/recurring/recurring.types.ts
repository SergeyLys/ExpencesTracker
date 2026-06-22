import { Prisma } from "@/app/generated/prisma/client";
import { RecurringPayment } from "../payment/payment.types";

export type RawRecurringTransaction = Prisma.RecurringTransactionGetPayload<{
  include: { category: true, payments: true };
}> & { payment?: RecurringPayment };

export type RecurringPaymentNormalized =
	Omit<RecurringPayment, "amount"> & {
		amount: number;
	};

export type RecurringTransaction =
	Omit<RawRecurringTransaction, "payments"> & {
		payments: RecurringPaymentNormalized[];
		payment?: RecurringPaymentNormalized;
		prefilledAmount?: number;
	};