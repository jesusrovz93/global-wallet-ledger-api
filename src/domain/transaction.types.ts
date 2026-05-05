import { Currency } from './money';

export type TransactionType = 'DEBIT' | 'CREDIT'

export interface Transaction {
  id: string;
  walletId: string;
  type: TransactionType;
  amount: number;
  currency: Currency;
  createdAt: Date;
}
