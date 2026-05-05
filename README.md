# Global Wallet Ledger API

Backend fintech learning project focused on building production-oriented evidence for a Backend Engineer role.

## Current Phase

### Phase 1.1 — TypeScript Wallet Domain

This phase implements the first domain layer for a wallet system using TypeScript and Jest.

Implemented concepts:

- TypeScript union types and interfaces
- Domain services
- Custom domain errors
- Unit testing with Jest
- Financial invariants for wallet transfers
- Immutable updates for wallet state

## Domain Rules Covered

The current wallet domain supports:

- Depositing money into a wallet
- Rejecting zero or negative deposit amounts
- Withdrawing money from a wallet
- Rejecting withdrawals with insufficient funds
- Transferring money between wallets with the same currency
- Rejecting transfers between different currencies
- Rejecting transfers to the same wallet
- Preserving total balance after an internal transfer

## Tech Stack So Far

- TypeScript
- Jest
- ts-jest
- Node.js

## Project Structure

```txt
src/
  domain/
    money.ts
    transaction.types.ts
    wallet-errors.ts
    wallet-service.ts
    wallet-service.spec.ts
    wallet.types.ts
```

## Run Tests

```bash
npm install
npm test
```

To run only the wallet domain tests:

```bash
npm test -- wallet-service.spec.ts
```

## Why This Project Exists

This project is being built as concrete backend engineering evidence for fintech systems. The focus is not only writing code, but demonstrating understanding of domain modeling, correctness, testability, and financial invariants.

## Upcoming Phases

- Phase 1.2: Money value object
- Phase 1.3: Use cases and repository interfaces
- Phase 1.4: Basic double-entry ledger in TypeScript
- Phase 2: NestJS modular API
- Phase 3: PostgreSQL and Prisma persistence
- Phase 4: Redis-based idempotency
- Phase 5: Integration/e2e testing and CI
