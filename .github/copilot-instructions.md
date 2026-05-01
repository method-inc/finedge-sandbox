# Copilot Instructions — FinEdge Sandbox

## Project Context

This is a React/TypeScript single-page application for a fictional finance dashboard.
It uses Vite as the build tool and Vitest for testing.
The app communicates with the FinEdge Accounts API (see the OpenAPI schema in `/docs/api`).

## Component Conventions

- All components are functional components using arrow function syntax.
- Use named exports for all components. No default exports.
- Props interfaces are named `[ComponentName]Props` and defined immediately above the component.
- Do not use `React.FC` — annotate props directly: `({ prop }: ComponentProps)`.
- Keep components focused: one responsibility per file.

## TypeScript Conventions

- Strict mode is enabled. Never use `any`. Use `unknown` and narrow it explicitly.
- Prefer explicit return types on all exported functions and hooks.
- Use `interface` for object shapes, `type` for unions and utility types.

## Hooks Conventions

- Custom hooks live in `src/hooks/` and are named `useX`.
- Each hook has a single responsibility. Don't combine unrelated logic.
- Hooks that fetch data return `{ data, isLoading, error }` — always include all three.

## Testing Conventions

- Test files are co-located with the source file: `Component.test.tsx` next to `Component.tsx`.
- Use Vitest with @testing-library/react for component tests.
- Test behaviour, not implementation. Do not test internal state directly.
- Every test file must have at least one test for the error/loading state.

## Naming Conventions

- Event handlers: `handleX` (e.g., `handleSubmit`, `handleAccountSelect`). Not `onX`.
- Boolean props and state: `isX`, `hasX` (e.g., `isLoading`, `hasError`).
- Constants: `SCREAMING_SNAKE_CASE`.

## Finance Domain Rules

- Never include real account numbers, API keys, customer PII, or internal pricing logic in prompts.
- Use placeholder values in examples (e.g., `acc_XXXXXXXXXX` for account IDs).
- Monetary values are integers in minor units (pence/cents), not floats. Use a `formatCurrency` utility for display.
