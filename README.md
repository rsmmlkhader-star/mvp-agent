# WhatsApp Agent MVP

Monorepo for the WhatsApp Agent MVP: a Next.js dashboard and a NestJS engine. The current foundation includes email/password signup and sign-in, workspace creation, membership roles, and PostgreSQL persistence. Product workflows such as WhatsApp messaging, knowledge ingestion, and the AI agent are not implemented.

## Prerequisites

- Node.js 20.9 or later
- Corepack and pnpm 9.15.4
- PostgreSQL 14 or later

## Local setup

From the repository root:

```sh
corepack enable
corepack prepare pnpm@9.15.4 --activate
pnpm install
cp apps/dashboard/.env.example apps/dashboard/.env.local
cp apps/engine/.env.example apps/engine/.env
```

Edit `apps/engine/.env` and set `DATABASE_URL` to your local PostgreSQL database and `JWT_SECRET` to a randomly generated secret (at least 32 characters). These values are intentionally blank in the example and must not be committed.

Generate the Prisma client and apply migrations:

```sh
pnpm db:generate
pnpm db:migrate
```

Run the apps with `pnpm dev` (dashboard `http://localhost:3000`, engine `http://localhost:3001`), or run either app separately with `pnpm dev:dashboard` / `pnpm dev:engine`.

Auth endpoints on the engine are `POST /auth/signup` and `POST /auth/signin`; signup requires `email`, `password`, `businessName`, `country`, and `timezone`. A successful signup creates a workspace and an owner membership. `GET /workspaces/:workspaceId` requires a bearer token and membership in the requested workspace. Google login is not configured; no provider credentials are included.

## Checks

```sh
pnpm lint
pnpm test
pnpm build
pnpm format:check
```

## Tenant data rule

The initial schema deliberately contains only identity and workspace-ownership tables because the product data model document was not available in this repository/context. Every future workspace-owned model must carry a non-null `workspaceId`, and every read/write path must include the authenticated workspace ID in its database predicate. Do not query tenant records by record ID alone. The workspace read service and focused test demonstrate membership-scoped access. Confirm the full domain schema against `Agent-MVP.pdf` before adding product tables.
