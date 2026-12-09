# @booking/backend

Hono + Prisma 7 + PostgreSQL 16 REST API for the multi-tenant restaurant booking platform.

## Local Development

1. Copy environment variables if `.env` does not exist:

```bash
cp .env.example .env
```

2. Start PostgreSQL and Redis from the monorepo root:

```bash
pnpm db:up
```

3. Generate Prisma client, apply migrations, and seed demo data:

```bash
pnpm --filter @booking/backend prisma:generate
pnpm --filter @booking/backend prisma:migrate
pnpm --filter @booking/backend prisma:seed
```

4. Start the development server (runs on `http://localhost:4000` by default):

```bash
pnpm --filter @booking/backend dev
```

## Testing & Validation

```bash
pnpm --filter @booking/backend test
pnpm --filter @booking/backend check-types
pnpm --filter @booking/backend build
```
