# Angular Assignment

Welcome. This take-home assignment focuses on Angular Signals and state design.

## Tech Stack

- Angular 21
- Signals for state management
- CSS
- pnpm

## Assignment Context

You are working on a customer operations dashboard.

The support queue UI is already built, but part of the state layer is intentionally incomplete. Your task is to finish that logic using Angular Signals.

Do not replace the approach with RxJS-based component state or an external state library.

## Your Task

Implement the missing logic in `src/app/support-queue.store.ts`.

### Required


1. Implement the `set` methods in the store.
2. Make `visibleTickets` filter correctly using all active filter signals.
3. Make `summary` and `completionRatio` derive correct values from current state.
4. Implement `markActiveAsDone` using immutable updates.
5. Implement `addInternalNote` so the selected ticket updates immediately.
6. Persist current filter state to `localStorage` using an Angular `effect`.

### Constraints

- Keep the solution signal-first.
- Do not introduce NgRx, Akita, ComponentStore, or a custom RxJS store.
- Keep the public API of the store small and readable.
- Prefer computed state over imperative recomputation.

### Bonus (Optional)

1. Restore filters from `localStorage` on startup.
2. Extract part of the UI into a child component using signal inputs.
3. Add one or two extra tests for edge cases you find relevant.

## What Is Already Provided

- A styled dashboard UI
- Seed data for the support queue
- A signal-based store skeleton
- Unit tests that describe expected behavior

Tests are expected to start red. The assignment is complete when tests pass and the app still behaves correctly.

## Getting Started

```bash
pnpm install
pnpm start
```

After the dev server starts, open `http://localhost:4200`.

## Run Tests

```bash
pnpm test
```
