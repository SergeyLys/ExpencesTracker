import { TransactionType } from '@/app/generated/prisma/browser';
import { selectRecurringWithCompletedPayment } from '@/lib/recurring/selectors/selectRecurringWithPayments';
import { useAppStore } from '@/store/AppStore';
import { createTransaction } from '@/lib/transaction/actions/createTransaction';
import { SaveTransactionInput } from '@/lib/transaction/transactions.types';

function formatAmount(value: unknown): string {
  const n =
    typeof value === 'number' ? value : typeof value === 'string' ? Number(value) : Number(value);
  return new Intl.NumberFormat(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(Number.isFinite(n) ? n : 0);
}

export function BudgetRecurring() {
  const currentBudget = useAppStore((state) => state.currentBudget);
  const items = useAppStore(selectRecurringWithCompletedPayment);
  const addTransaction = useAppStore((state) => state.addTransaction);
  const addRecurringPayment = useAppStore((state) => state.addRecurringPayment);

  if (items.length === 0) {
    return (
      <section className="rounded-2xl border border-zinc-200 border-dashed p-6 text-center text-sm text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
        No recurring items overlap this period.
      </section>
    );
  }

  async function handlePay(payload: SaveTransactionInput & { recurringTransactionId: string }) {
    const result = await createTransaction({
      amount: Number(payload.amount),
      categoryId: payload.categoryId,
      date: payload.date,
      type: payload.type,
      periodId: payload.periodId,
      recurringTransactionId: payload.recurringTransactionId,
      recurringPaymentId: null,
    });

    if (result.ok && result.data) {
      addTransaction(result.data.transaction);

      if (result.data.payment) {
        addRecurringPayment(result.data.payment);
      }
    }
  }

  return (
    <section className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950/40">
      <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">Recurring</h2>
      <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
        Scheduled items active during this budget window
      </p>

      <ul className="mt-6 divide-y divide-zinc-100 dark:divide-zinc-800">
        {items.map((item) => {
          const isUnpaid = !item.payment || item.payment?.status === 'unpaid';

          return (
            <li
              key={item.id}
              className="flex flex-wrap items-center justify-between gap-3 py-3 first:pt-0"
            >
              <div>
                <p className="font-medium text-zinc-900 dark:text-zinc-100">{item.title}</p>

                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  Day {item.dayOfMonth} · {item.type}
                  {item.category ? ` · ${item.category.name}` : ''}
                </p>
              </div>

              <div className="flex items-center gap-4">
                <div className="text-right">
                  <span className="tabular-nums text-sm font-medium text-zinc-800 dark:text-zinc-200">
                    {formatAmount(item.payment?.amount ?? item.prefilledAmount ?? 0)}
                  </span>

                  <div>
                    {isUnpaid ? (
                      <button
                        onClick={() =>
                          handlePay({
                            amount: item.payment?.amount ?? item.prefilledAmount ?? 0,
                            categoryId: item.categoryId || '',
                            date: new Date().toISOString(),
                            type: TransactionType.expense,
                            periodId: currentBudget?.id || null,
                            recurringTransactionId: item.id,
                            recurringPaymentId: null,
                          })
                        }
                        className="mt-1 inline-flex items-center rounded-md border border-amber-200 bg-amber-50 px-2 py-0.5 text-xs font-medium text-amber-600 transition hover:border-amber-300 hover:bg-amber-100 hover:text-amber-700 dark:border-amber-900/40 dark:bg-amber-950/20 dark:text-amber-400 dark:hover:border-amber-800 dark:hover:bg-amber-950/30 dark:hover:text-amber-300"
                      >
                        Pay
                      </button>
                    ) : (
                      <div
                        className={`text-xs capitalize px-2 ${
                          item.payment?.status === 'paid'
                            ? 'text-emerald-500'
                            : item.payment?.status === 'skipped'
                              ? 'text-zinc-400'
                              : 'text-amber-500'
                        }`}
                      >
                        {item.payment?.status || 'unpaid'}
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <div
                    className={`h-2 w-2 rounded-full transition ${
                      item.payment?.status === 'paid'
                        ? 'bg-emerald-500'
                        : item.payment?.status === 'skipped'
                          ? 'bg-zinc-400'
                          : 'bg-amber-500'
                    }`}
                  />
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
