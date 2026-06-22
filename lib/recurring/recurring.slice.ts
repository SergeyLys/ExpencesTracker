import { RecurringPayment } from '../payment/payment.types';
import { RecurringTransaction } from './recurring.types';

export type RecurringSlice = {
  recurringTransactions: RecurringTransaction[];

  setRecurring: (items: RecurringTransaction[]) => void;

  addRecurringPayment: (payment: RecurringPayment) => void;

  removeRecurringPayment: (paymentId: string) => void;

  updateRecurringPayment: (
    recurringId: string,
    patch: Partial<RecurringPayment>
  ) => void;

  // updateRecurringPayment: (
  //   recurringId: string,
  //   patch: Partial<RecurringTransaction["payment"]>
  // ) => void;
};

export const createRecurringSlice = (set: any, get: any): RecurringSlice => ({
  recurringTransactions: [],

  addRecurringPayment: (payment: RecurringPayment) =>
    set((state: RecurringSlice) => ({
      recurringTransactions: state.recurringTransactions.map((r) => {
        return r.id === payment.recurringId
          ? {
              ...r,
              payments: [...r.payments, payment],
            }
          : r;
      }),
    })),

  removeRecurringPayment: (paymentId: string) =>
    set((state: RecurringSlice) => ({
      recurringTransactions: state.recurringTransactions.map((r) => ({
        ...r,
        payments: r.payments.filter((p) => p.id !== paymentId),
      })),
    })),

  updateRecurringPayment: (recurringId, patch) =>
    set((state: RecurringSlice) => ({
      recurringTransactions: state.recurringTransactions.map((r) =>
        r.id === recurringId
          ? {
              ...r,
              payment: r.payment
                ? { ...r.payment, ...patch }
                : r.payment,
            }
          : r
      ),
    })),

  setRecurring: (recurring) => set({ recurring }),

  // updateRecurringPayment: (recurringId, patch) =>
  //   set((state: RecurringSlice) => ({
  //     recurring: state.recurring.map((r) =>
  //       r.id === recurringId
  //         ? {
  //             ...r,
  //             payment: r.payment
  //               ? { ...r.payment, ...patch }
  //               : r.payment,
  //           }
  //         : r
  //     ),
  //   })),
});
