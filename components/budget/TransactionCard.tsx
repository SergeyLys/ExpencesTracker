'use client';

import { useState } from 'react';
import { TransactionType } from '@/app/generated/prisma/enums';
import { cn } from '@/helpers/cn';
import { CategoriesDropdown } from '../categories/CategoriesDropdown';
import {
  createTransaction,
  CreateTransactionResult,
} from '@/lib/transaction/actions/createTransaction';
import { BudgetTransaction } from '@/lib/transaction/transactions.types';
import {
  updateTransaction,
  UpdateTransactionResult,
} from '@/lib/transaction/actions/updateTransaction';
import { removeTransaction } from '@/lib/transaction/actions/removeTransaction';
import { useAppStore } from '@/store/AppStore';
import { Check, CheckCheck, LoaderCircle, X } from 'lucide-react';

type EditingTransaction = {
  id?: string | null;
  amount: string;
  category: string | null;
  date: string;
  type: TransactionType;
  periodId: string | null;
};

type TransactionCardProps = {
  transaction?: BudgetTransaction;
  onSave?: (transaction: BudgetTransaction) => void;
  onDelete?: (transaction: BudgetTransaction) => void;
  budgetId?: string;
};

function toInputDate(date: Date) {
  return new Date(date).toISOString().split('T')[0];
}

type SaveState = 'idle' | 'saving' | 'saved' | 'error';

export function TransactionCard({ transaction, onSave, onDelete, budgetId }: TransactionCardProps) {
  const initialDraft: EditingTransaction = {
    id: transaction?.id,
    amount: transaction ? String(transaction.amount) : '',
    category: transaction?.category?.id ?? '',
    date: transaction ? toInputDate(transaction.date) : toInputDate(new Date()),
    type: transaction?.type ?? 'expense',
    periodId: transaction?.periodId || budgetId || null,
  };

  const [draft, setDraft] = useState<EditingTransaction>(initialDraft);

  const [saveState, setSaveState] = useState<SaveState>(transaction ? 'saved' : 'idle');

  const [error, setError] = useState<string | null>(null);

  async function persistTransaction() {
    try {
      setSaveState('saving');
      setError(null);

      console.log(draft);

      let result: CreateTransactionResult | UpdateTransactionResult;

      if (draft.id) {
        result = await updateTransaction({
          id: draft.id,
          amount: Number(draft.amount),
          categoryId: draft.category!,
          date: draft.date,
          type: draft.type,
          periodId: draft.periodId || budgetId || null,
          recurringPaymentId: transaction?.recurringPaymentId || null,
        });
      } else {
        result = await createTransaction({
          amount: Number(draft.amount),
          categoryId: draft.category!,
          date: draft.date,
          type: draft.type,
          periodId: draft.periodId || budgetId || null,
          recurringPaymentId: null,
        });
      }

      if (!result.ok) {
        setSaveState('error');
        setError(result.error);
        return;
      }

      if (result.data.transaction) {
        onSave?.(result.data.transaction);
      }

      if (!draft.id) {
        setDraft({
          id: null,
          amount: '',
          category: null,
          date: toInputDate(new Date()),
          type: 'expense',
          periodId: budgetId || null,
        });
      }

      setSaveState('saved');
    } catch (e) {
      console.error(e);
      setSaveState('error');
      setError('Unexpected error while saving');
    }
  }

  const handleDelete = async (transaction: BudgetTransaction) => {
    try {
      const res = await removeTransaction(transaction);

      if (!res.ok) {
        setError(res.error);
        return;
      }

      onDelete?.(transaction);
    } catch (e) {
      console.error(e);
      setError('Unexpected error while deleting');
    }
  };

  const isDirty = (Object.keys(draft) as Array<keyof EditingTransaction>).some(
    (key) => draft[key] !== initialDraft[key]
  );

  return (
    <div className="group rounded-xl border border-zinc-200 bg-white px-3 py-3 transition hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:border-zinc-700">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <div className="rounded-md border border-zinc-200 bg-zinc-50 px-2 py-1 text-xs text-zinc-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300">
              <CategoriesDropdown
                value={draft.category || ''}
                onChange={(value) => setDraft((prev) => ({ ...prev, category: value }))}
              />
            </div>

            <select
              value={draft.type}
              onChange={(e) =>
                setDraft((prev) => ({
                  ...prev,
                  type: e.target.value as TransactionType,
                }))
              }
              className="rounded-md border border-zinc-200 bg-zinc-50 px-2 py-1 text-xs dark:border-zinc-700 dark:bg-zinc-900"
            >
              <option value="expense">expense</option>
              <option value="income">income</option>
            </select>
          </div>

          <div className="mt-2">
            <input
              type="date"
              value={draft.date}
              onChange={(e) => setDraft((prev) => ({ ...prev, date: e.target.value }))}
              className="bg-transparent text-xs text-zinc-500 dark:text-zinc-400"
            />
          </div>
        </div>

        <div className="shrink-0">
          <input
            placeholder="0.00"
            pattern="^\d+(\.\d{1,2})?$"
            value={draft.amount}
            onChange={(e) =>
              setDraft((prev) => ({
                ...prev,
                amount: /^\d*\.?\d{0,2}$/.test(e.target.value) ? e.target.value : prev.amount,
              }))
            }
            className={cn(
              'w-24 bg-transparent text-right text-sm font-semibold tabular-nums outline-none',
              draft.type === 'income' ? 'text-emerald-600' : 'text-rose-600'
            )}
          />
        </div>

        <div className="flex items-center gap-2">
          {isDirty ? (
            <button
              onClick={persistTransaction}
              className="text-zinc-500 transition hover:text-emerald-600"
              title="Save changes"
            >
              <Check className="h-4 w-4" />
            </button>
          ) : saveState === 'saving' ? (
            <LoaderCircle className="h-4 w-4 animate-spin text-amber-500" />
          ) : (
            <CheckCheck className="h-4 w-4 text-emerald-500" />
          )}

          {draft.id && transaction && (
            <button
              onClick={() => handleDelete(transaction)}
              className="text-zinc-400 transition hover:text-red-500"
              title="Delete transaction"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {error && <div className="mt-2 text-xs text-red-500">{error}</div>}
    </div>
  );
}
