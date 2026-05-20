"use client";

import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import type { BudgetTransaction } from "@/lib/transaction/transactions.types";
import { useAppStore } from "@/lib/store/budget.store";

type TransactionsResponse = {
  data: BudgetTransaction[];
};

export function useBudgetTransactions(
  budgetId: string,
) {
  const transactions =
    useAppStore((s) => s.transactions);

  const setTransactions =
    useAppStore((s) => s.setTransactions);

  const query = useQuery<TransactionsResponse>({
    queryKey: ["transactions", budgetId],

    queryFn: async () => {
      const res = await fetch(
        `/api/budgets/${budgetId}/transactions`,
      );

      if (!res.ok) {
        throw new Error(
          "Failed to load transactions",
        );
      }

      return res.json();
    },

    staleTime: 1000 * 60 * 30,
  });

  useEffect(() => {
    if (query.data?.data) {
      setTransactions(query.data.data);
    }
  }, [query.data, setTransactions]);

  return {
    transactions,

    isLoading: query.isLoading,
    error: query.error,
    refetch: query.refetch,

    isFetching: query.isFetching,
    isSuccess: query.isSuccess,
  };
}