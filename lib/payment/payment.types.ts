export type RecurringPayment = {
  id: string;
  recurringId: string;
  year: number;
  month: number;
  amount: number;
  status: string;
  createdAt: Date;
}