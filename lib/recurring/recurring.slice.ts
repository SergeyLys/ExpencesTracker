import { RecurringTransaction } from "./recurring.types";

export type RecurringSlice = {
  recurringTransactions: RecurringTransaction[];

  setRecurring: (items: RecurringTransaction[]) => void;

  // updateRecurringPayment: (
  //   recurringId: string,
  //   patch: Partial<RecurringTransaction["payment"]>
  // ) => void;
};

export const createRecurringSlice = (set: any, get: any): RecurringSlice => ({
  recurringTransactions: [],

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