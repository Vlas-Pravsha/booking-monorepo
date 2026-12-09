# AGENTS.md - Booking System Monorepo Guide

## Project Overview

This repository is a pnpm + Turborepo monorepo for a multi-tenant restaurant booking platform.

Current runtime applications and shared packages live in `apps/` and `packages/`:

- `apps/application` - customer-facing, marketing, auth, onboarding, and admin UI (`booking-system`)
- `apps/backend` - REST API, authentication, restaurant/admin/public data access, and persistence (`@booking/backend`)
- `packages/contracts` - shared Zod schemas and TypeScript contracts (`@booking/contracts`)

## Architecture At A Glance

```text
Browser / tenant subdomain / admin subdomain
  -> Next.js 16 application (App Router, proxy-based subdomain rewrites)
  -> shared API client + @booking/contracts + TanStack Query / Redux on the frontend
  -> Hono REST API on the backend
  -> Zod validation + domain functions + Prisma 7 (@prisma/adapter-pg)
  -> PostgreSQL 16 database (Docker Compose)
```

Important current nuance:

- Frontend and backend are separate apps synchronized through `@booking/contracts`.
- Real API-backed flows exist for auth, password recovery (`forgot-password` / `reset-password`), marketing `contact-requests`, restaurant owner data, public tenant availability/reservations, admin bookings, admin customers, and admin tables.
- Password recovery currently logs reset links via the notification logger until an email provider (e.g., Resend) is wired. AI discount engine, dynamic weekly schedules, and S3 uploads are tracked in `tasks/`.

## Hard Requirements

1. Keep contracts, backend, and frontend aligned. Start API changes in `packages/contracts`, then update `apps/backend` and `apps/application`.
2. Treat `apps/*` and `packages/*` as the source of truth.
3. All user-facing UI copy must stay in Ukrainian unless the task explicitly says otherwise.
4. Use strict TypeScript. Avoid `any`, avoid unsafe casts, and prefer explicit types when they clarify intent.
5. Do not edit generated Prisma client files in `apps/backend/src/generated/prisma` manually.
6. Run validation (lint/format check, typecheck, tests, and build) before finishing work.

## Prompting Expectations For This Repo

When working in this repository, always make the task explicit in four parts whenever possible:

- Goal - what feature, fix, or refactor is being requested
- Context - which apps, routes, docs, errors, or files matter
- Constraints - architecture rules, multi-tenant rules, Ukrainian UI copy, generated-file boundaries
- Done when - which commands passed and what user-visible behavior changed

For review tasks, also load `code_review.md`.

## Workspace Structure

```text
apps/
  application/  Next.js 16 frontend using Feature-Sliced Design
  backend/      Hono API with Prisma 7 + PostgreSQL
packages/
  contracts/    Shared Zod schemas and TypeScript contracts
docker/
  postgres/     PostgreSQL initialization scripts
tasks/
  *.md          Implementation roadmap and specifications
openspec/
  changes/      OpenSpec change history / archive
  specs/        OpenSpec specs
.agents/
  local agent-related files and skills
```

## Key Technology Choices

- Monorepo: [pnpm Workspaces](https://pnpm.io/workspaces), [Turborepo](https://turbo.build/repo)
- Frontend: [Next.js 16](https://nextjs.org/), [React 19](https://react.dev/), [Tailwind CSS 4](https://tailwindcss.com/), [TanStack Query](https://tanstack.com/query/latest), [Redux Toolkit](https://redux-toolkit.js.org/), [shadcn/ui](https://ui.shadcn.com/), [Radix UI](https://www.radix-ui.com/)
- Backend: [Hono](https://hono.dev/), [Zod](https://zod.dev/), [Prisma 7](https://www.prisma.io/), [PostgreSQL 16](https://www.postgresql.org/), [JOSE](https://github.com/panva/jose), [Pino](https://getpino.io/)
- Testing / validation / tooling: [Vitest](https://vitest.dev/), [TypeScript](https://www.typescriptlang.org/), [Ultracite](https://www.ultracite.ai/) via `oxlint` + `oxfmt`, Docker Compose

## Development Commands

From the repository root:

```bash
pnpm db:up        # Start local PostgreSQL + Redis via docker-compose.yml
pnpm db:down      # Stop local PostgreSQL + Redis
pnpm dev          # Run all app dev tasks through Turbo
pnpm test         # Run workspace test suites through Turbo
pnpm build        # Build workspace packages/apps through Turbo
pnpm check        # Ultracite lint + format check
pnpm check-types  # Type-check workspace packages/apps through Turbo
pnpm fix          # Ultracite autofix
```

App-specific guides:

- Frontend guide: `apps/application/AGENTS.md`
- Backend guide: `apps/backend/AGENTS.md`
- Task roadmap: `tasks/README.md`
- Review checklist: `code_review.md`
- Repo skills: `.agents/skills/`

## Environment Summary

Templates are provided in `.env.example`, `apps/backend/.env.example`, and `apps/application/.env.example`.

Frontend (`apps/application`):

- `NEXT_PUBLIC_API_URL` - base URL for backend requests (default local: `http://localhost:4000`)
- `NEXT_PUBLIC_ROOT_DOMAIN` - used by tenant/admin subdomain helpers (default local: `localhost:3000`)
- `NEXT_PUBLIC_ADMIN_SUBDOMAIN` - admin subdomain rewrite target (default: `admin`)

Backend (`apps/backend`):

- `DATABASE_URL` - PostgreSQL connection string
- `PORT` - HTTP server port (default: `4000`)
- `APP_BASE_URL` - public frontend base URL
- `JWT_ACCESS_SECRET` / `JWT_REFRESH_SECRET` (min 32 chars)
- `ACCESS_TOKEN_TTL_MINUTES` / `REFRESH_TOKEN_TTL_DAYS` / `PASSWORD_RESET_TOKEN_TTL_MINUTES`
- `LOG_LEVEL`

## How To Work In This Repo

For frontend work:

- Read `apps/application/AGENTS.md`
- Respect Feature-Sliced Design boundaries
- Use the shared API client, `@booking/contracts`, and entity/feature hooks

For backend work:

- Read `apps/backend/AGENTS.md`
- Keep routes thin and domain modules responsible for business rules
- Update `packages/contracts`, Prisma schema, backend routes/domains, and frontend consumers together when API shape changes

For cross-cutting features:

1. Define or update the shared contract in `packages/contracts`.
2. Implement backend domain, Prisma, and route changes in `apps/backend`.
3. Update frontend typed usage and UI state flow in `apps/application`.
4. Validate contracts, backend, and frontend.

## Definition Of Done

Unless the task explicitly says otherwise, work is only done when:

1. The implementation matches the request across all affected layers (`packages/contracts`, `apps/backend`, `apps/application`).
2. Any mocked flow you touched is either kept intentionally mocked and documented, or upgraded to a real backend-backed implementation.
3. Relevant checks (`check`, `check-types`, `test`, `build`) were run and reported.
4. The final diff was reviewed for regressions, tenant-routing issues, and API/frontend mismatch.

Minimum validation by area:

- Contracts: `pnpm --filter @booking/contracts check-types`
- Frontend-only: `pnpm --filter booking-system check-types` and `pnpm --filter booking-system build`
- Backend-only: `pnpm --filter @booking/backend check-types`, `pnpm --filter @booking/backend test`, and `pnpm --filter @booking/backend build`
- Full-stack: run all of the above plus `pnpm check`

## Review Guidance

For explicit reviews, use `code_review.md` as the repository review contract.

Prioritize:

- correctness and regressions
- frontend/backend contract drift
- tenant and subdomain routing issues
- auth/session edge cases
- Prisma schema or migration risks
- places where mocked frontend behavior hides missing backend work

## Repeatable Workflows

This repo keeps repeatable team workflows in `.agents/skills/`.

Current repo-specific skills:

- `booking-full-stack-change` - for changes that cross `apps/application` and `apps/backend`
- `booking-mock-to-api-rollout` - for replacing mocked frontend flows with real API-backed behavior

Use them when the task clearly matches instead of re-deriving the same checklist each time.

## Quality Bar

- Prefer small, surgical changes over broad rewrites.
- Preserve multi-tenant behavior: admin subdomain, tenant subdomain, and root marketing site each have distinct routing expectations.
- Keep API envelopes consistent. Existing backend responses use `{ data: ... }`; errors are normalized by the Hono error middleware.
- Reuse existing patterns before introducing new abstractions.
- If you find an older instruction that contradicts the current codebase, follow the codebase and update the documentation if part of your task.
