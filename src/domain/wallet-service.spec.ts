import { WalletService } from './wallet-service';
import { Wallet } from './wallet.types';
import {
  CurrencyMismatchError,
  InsufficientFundsError,
  InvalidAmountError,
  SameWalletTransferError,
} from './wallet-errors';

describe('WalletService', () => {
  // Arrange compartido: creamos una instancia del servicio de dominio.
  // Este servicio no depende de base de datos, HTTP ni framework; por eso se puede testear aislado.
  const service = new WalletService();

  // Wallet origen usada en la mayoría de casos.
  // Tiene 100 USD para probar depósitos, retiros y transferencias.
  const walletA: Wallet = {
    id: 'wallet-a',
    userId: 'user-1',
    currency: 'USD',
    balance: 100,
  };

  // Wallet destino con la misma moneda que walletA.
  // Esto permite probar una transferencia válida entre wallets compatibles.
  const walletB: Wallet = {
    id: 'wallet-b',
    userId: 'user-2',
    currency: 'USD',
    balance: 50,
  };

  it('deposits money into a wallet', () => {
    // Regla: un depósito válido debe incrementar el balance de la wallet.
    // Si walletA tiene 100 y depositamos 25, el nuevo balance esperado es 125.
    const result = service.deposit(walletA, 25);

    expect(result.balance).toBe(125);
  });

  it('rejects zero deposit amount', () => {
    // Regla: no se puede depositar cero.
    // En un sistema financiero, un movimiento de monto 0 no representa una operación válida.
    expect(() => service.deposit(walletA, 0)).toThrow(InvalidAmountError);
  });

  it('rejects negative deposit amount', () => {
    // Regla: no se puede depositar un monto negativo.
    // Un depósito negativo sería ambiguo y podría comportarse como un retiro encubierto.
    expect(() => service.deposit(walletA, -10)).toThrow(InvalidAmountError);
  });

  it('withdraws money from a wallet', () => {
    // Regla: un retiro válido debe disminuir el balance de la wallet.
    // Si walletA tiene 100 y retiramos 40, el nuevo balance esperado es 60.
    const result = service.withdraw(walletA, 40);

    expect(result.balance).toBe(60);
  });

  it('rejects withdraw when balance is insufficient', () => {
    // Regla: no se puede retirar más dinero del disponible.
    // walletA tiene 100, por lo tanto intentar retirar 200 debe fallar.
    expect(() => service.withdraw(walletA, 200)).toThrow(
      InsufficientFundsError,
    );
  });

  it('transfers money between wallets', () => {
    // Regla: una transferencia válida debe debitar la wallet origen
    // y acreditar la wallet destino por el mismo monto.
    // walletA: 100 - 25 = 75
    // walletB: 50 + 25 = 75
    const result = service.transfer(walletA, walletB, {
      fromWalletId: walletA.id,
      toWalletId: walletB.id,
      amount: 25,
      idempotencyKey: 'transfer-001',
    });

    expect(result.fromWallet.balance).toBe(75);
    expect(result.toWallet.balance).toBe(75);
  });

  it('preserves total balance after transfer', () => {
    // Regla fintech clave: una transferencia interna no crea ni destruye dinero.
    // Solo mueve valor entre wallets.
    // Total antes: walletA + walletB
    const totalBefore = walletA.balance + walletB.balance;

    const result = service.transfer(walletA, walletB, {
      fromWalletId: walletA.id,
      toWalletId: walletB.id,
      amount: 25,
      idempotencyKey: 'transfer-002',
    });

    // Total después: balances resultantes de ambas wallets.
    // Debe ser exactamente igual al total inicial.
    const totalAfter = result.fromWallet.balance + result.toWallet.balance;

    expect(totalAfter).toBe(totalBefore);
  });

  it('rejects transfer between different currencies', () => {
    // Arrange específico: wallet en COP para probar incompatibilidad de moneda.
    // walletA está en USD, entonces USD -> COP debe rechazarse por ahora.
    const copWallet: Wallet = {
      id: 'wallet-c',
      userId: 'user-3',
      currency: 'COP',
      balance: 100,
    };

    // Regla: no se permite transferir entre monedas distintas sin una operación FX explícita.
    // Si en el futuro soportamos cambio de divisa, será otro caso de uso diferente.
    expect(() =>
      service.transfer(walletA, copWallet, {
        fromWalletId: walletA.id,
        toWalletId: copWallet.id,
        amount: 25,
        idempotencyKey: 'transfer-003',
      }),
    ).toThrow(CurrencyMismatchError);
  });

  it('rejects transfer to the same wallet', () => {
    // Regla: no tiene sentido transferir desde una wallet hacia sí misma.
    // Esta operación no cambia el estado y puede esconder errores del cliente.
    expect(() =>
      service.transfer(walletA, walletA, {
        fromWalletId: walletA.id,
        toWalletId: walletA.id,
        amount: 25,
        idempotencyKey: 'transfer-004',
      }),
    ).toThrow(SameWalletTransferError);
  });
});
