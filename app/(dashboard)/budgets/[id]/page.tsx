import { BudgetClientPage } from '@/components/budget/BudgetClient';
import { getBudgetById } from '@/lib/budget/actions/getBudgetById';
import { getRecurringTransactions } from '@/lib/recurring/actions/getRecurringTransactions';
import { getTransactionByBudgetId } from '@/lib/transaction/actions/getTransactionByBudgetId';
import { BudgetStateProvider } from './BudgetStateProvider';

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function BudgetByIdPage({ params }: PageProps) {
  const { id } = await params;
  const [currentBudget, recurringTransactions, allTransactions] = await Promise.all([
    getBudgetById(id),
    getRecurringTransactions(),
    getTransactionByBudgetId(id),
  ]);

  const serverState = {
    currentBudget: currentBudget.data,
    recurringTransactions: recurringTransactions.data || [],
    transactions: allTransactions.data || [],
  };

  return (
    <BudgetStateProvider initialState={serverState}>
      <BudgetClientPage />
    </BudgetStateProvider>
  );
}
