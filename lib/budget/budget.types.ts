import { RecurringTransaction } from "../recurring/recurring.types";
import { BudgetTransaction } from "../transaction/transactions.types";

export type BudgetDetailDTO = {
  id: string;
  startsAt: string;
  endsAt: string | null;
  title: string;
  // transactions: BudgetTransaction[];
  // recurringDuringPeriod: RecurringTransaction[];
};

export type BudgetDetailWithRecurring = BudgetDetailDTO & {
  recurringDuringPeriod: RecurringTransaction[];
};

export type GetBudgetByIdResult =
  | { ok: true; data: BudgetDetailDTO }
  | { ok: false; error: string };
