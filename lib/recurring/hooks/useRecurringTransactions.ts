"use client";

import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import type { BudgetTransaction } from "@/lib/transaction/transactions.types";
import { useAppStore } from "@/lib/store/budget.store";
import { normalizePayment } from "@/lib/payment/normalizePayment";
import { RecurringTransaction } from "../recurring.types";

type RecurringTransactionsResponse = {
  data: RecurringTransaction[];
};

export function useRecurringTransactions(
  budgetId: string,
) {
  const allRecurringTransactions =
    useAppStore((s) => s.recurringTransactions);
  const allTransactions =
    useAppStore((s) => s.transactions);
  const currentBudgets = useAppStore((s) => s.currentBudgets);

  const currentTransactions = allTransactions.filter(item => item.periodId === currentBudgets[0].id);

  const recurringTransactions = allRecurringTransactions.map((recurring) => {
    const {payments, ...recurringData} = recurring;
    const recurringPaymentTransaction = payments.find((payment) => {
      return currentTransactions.find((tx) => tx.recurringPaymentId === payment.id);
    });

    return {
      ...recurringData,
      payments: [],
      payment: recurringPaymentTransaction ? normalizePayment(recurringPaymentTransaction) : undefined
    }
  });

  return {
    recurringTransactions
  };
}