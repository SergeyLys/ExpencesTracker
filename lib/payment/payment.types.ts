export type RecurringPayment = {
  id: string;
  recurringId: string;
  year: number;
  month: number;
  dueDate: Date;
  amount: number;
  status: string;
  createdAt: Date;
}