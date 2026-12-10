# WhatsApp Agent MVP

Monorepo foundation for the WhatsApp Agent MVP. It contains a Next.js dashboard app and a NestJS engine app; product functionality is intentionally not implemented yet.

## Prerequisites

- Node.js 20.9 or later
- Corepack (included with supported Node.js distributions)
- pnpm 9.15.4, activated through Corepack

## Local setup

From the repository root:

```sh
corepack enable
corepack prepare pnpm@9.15.4 --activate
pnpm install
cp apps/dashboard/.env.example apps/dashboard/.env.local
cp apps/engine/.env.example apps/engine/.env
pnpm dev
```

The dashboard is served at `http://localhost:3000`; the engine starts with NestJS defaults. Environment files contain variable names with blank values; fill them only when a later implementation requires them. Do not commit populated local environment files.

Useful commands:

```sh
pnpm dev:dashboard
pnpm dev:engine
pnpm lint
pnpm format:check
pnpm build
```

## Workspace layout

- `apps/dashboard`: Next.js App Router, TypeScript, and Tailwind CSS.
- `apps/engine`: NestJS and TypeScript.

Authentication, persistence, WhatsApp integration, and other product features are not included in this foundation.
