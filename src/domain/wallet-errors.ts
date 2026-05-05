export class InvalidAmountError extends Error {
  constructor() {
    super('Amount must be greater than zero');
    this.name = 'InvalidAmountError';
  }
}

export class InsufficientFundsError extends Error {
  constructor() {
    super('Insufficient funds');
    this.name = 'InsufficientFundsError';
  }
}

export class CurrencyMismatchError extends Error {
  constructor() {
    super('Wallet currencies do not match');
    this.name = 'CurrencyMismatchError';
  }
}

export class SameWalletTransferError extends Error {
  constructor() {
    super('Cannot transfer to the same wallet');
    this.name = 'SameWalletTransferError';
  }
}