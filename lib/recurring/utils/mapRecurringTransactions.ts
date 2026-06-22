import { BudgetTransaction } from '../../transaction/transactions.types';
import { RecurringTransaction } from '../recurring.types';

type Params = {
  recurringTransactions: RecurringTransaction[];
  allTransactions: BudgetTransaction[];
};

export function mapRecurringTransactions({
  recurringTransactions,
  allTransactions,
}: Params): RecurringTransaction[] {
  return recurringTransactions.map((recurring) => {
    const { payments, ...recurringData } = recurring;

    const linkedPayment = payments.find((payment) =>
      allTransactions.some((tx) => tx.recurringPaymentId === payment.id)
    );

    const lastPayment = payments[payments.length - 1];

    return {
      ...recurringData,
      payments: [],
      prefilledAmount: lastPayment?.amount,
      payment: linkedPayment,
    };
  });
}
