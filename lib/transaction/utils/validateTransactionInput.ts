import { SaveTransactionInput } from '../transactions.types';

export function validateTransactionInput(input: SaveTransactionInput): string | null {
  if (!input.categoryId) {
    return 'Category is required';
  }

  if (!input.periodId) {
    return 'Budget period is required';
  }

  if (!input.amount || input.amount <= 0) {
    return 'Amount must be greater than 0';
  }

  if (Number.isNaN(new Date(input.date).getTime())) {
    return 'Invalid transaction date';
  }

  return null;
}
