import { Currency } from './money';

export interface User {
  id: string;
  email: string;
  fullName: string;
}

export interface Wallet {
  id: string;
  userId: string;
  currency: Currency;
  balance: number;
}

export interface TransferInput {
  fromWalletId: string;
  toWalletId: string;
  amount: number;
  idempotencyKey: string;
}

