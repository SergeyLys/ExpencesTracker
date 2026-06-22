import { RecurringTransaction } from '../recurring/recurring.types';

export type BudgetDetailDTO = {
  id: string;
  startsAt: string;
  endsAt: string | null;
  title: string;
};

export type BudgetDetailWithRecurring = BudgetDetailDTO & {
  recurringDuringPeriod: RecurringTransaction[];
};

export type GetBudgetByIdResult =
  | { ok: true; data: BudgetDetailDTO }
  | { ok: false; error: string };

export type CreateBudgetInput = {
  title: string;
  startsAt: string;
  endsAt: string | null;
};

export type CreateBudgetResult = { ok: true; data: BudgetDetailDTO } | { ok: false; error: string };

export type UpdateBudgetInput = {
  id: string;
  title?: string;
  startsAt?: string;
  endsAt: string | null;
};

export type UpdateBudgetResult = { ok: true; data: BudgetDetailDTO } | { ok: false; error: string };

export type DeleteBudgetResult = { ok: true } | { ok: false; error: string };
