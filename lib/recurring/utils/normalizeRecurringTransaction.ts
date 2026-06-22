import { normalizePayment } from '../../payment/normalizePayment';
import { RawRecurringTransaction, RecurringTransaction } from '../recurring.types';

export function normalizeRecurringTransaction(tx: RawRecurringTransaction): RecurringTransaction {
  return {
    ...tx,
    payments: tx.payments.map(normalizePayment),
  };
}
