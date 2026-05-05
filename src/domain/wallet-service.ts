import { TransferInput, Wallet } from './wallet.types';
import {
  CurrencyMismatchError,
  InsufficientFundsError,
  InvalidAmountError,
  SameWalletTransferError,
} from './wallet-errors';

export class WalletService {
  deposit(wallet: Wallet, amount: number): Wallet {
    if (amount <= 0) {
      throw new InvalidAmountError();
    }

    return {
      ...wallet,
      balance: wallet.balance + amount,
    };
  }

  withdraw(wallet: Wallet, amount: number): Wallet {
    if (amount <= 0) {
      throw new InvalidAmountError();
    }

    if (wallet.balance < amount) {
      throw new InsufficientFundsError();
    }

    return {
      ...wallet,
      balance: wallet.balance - amount,
    };
  }

  transfer(
    fromWallet: Wallet,
    toWallet: Wallet,
    input: TransferInput,
  ): { fromWallet: Wallet; toWallet: Wallet } {
    if (fromWallet.currency !== toWallet.currency) {
      throw new CurrencyMismatchError();
    }
    if (fromWallet.id === toWallet.id) {
      throw new SameWalletTransferError();
    }

    const updatedFromWallet = this.withdraw(fromWallet, input.amount);
    const updatedToWallet = this.deposit(toWallet, input.amount);

    return {
      fromWallet: updatedFromWallet,
      toWallet: updatedToWallet,
    };
  }
}
