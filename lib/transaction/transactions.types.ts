import { TransactionType } from '@/app/generated/prisma/enums';

export type BudgetTransaction = {
  id: string;
  amount: number;
  type: TransactionType;
  date: Date;
  note?: string | null;
  category?: {
    id: string;
    name: string;
  } | null;
  periodId: string | null;
  recurringPaymentId: string | null;
};

export type SaveTransactionInput = {
  id?: string;
  amount: number;
  categoryId: string;
  date: string;
  type: TransactionType;
  periodId: string | null;
  recurringTransactionId?: string;
  recurringPaymentId: string | null;
};
