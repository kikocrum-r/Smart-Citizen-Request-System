# Smart Citizen Request System (SCRS)

A civic-tech platform for reporting, tracking and resolving community issues.

## Current milestone: Foundation

This repository is an independent implementation. It is intentionally separate from any other SCRS implementation until a deliberate integration phase.

### Stack

- Web: Next.js, React, TypeScript
- API: NestJS, TypeScript
- Data: PostgreSQL, Prisma
- Local infrastructure: Docker Compose, Redis
- Workspace: pnpm monorepo

## Prerequisites

- Node.js 20 or newer
- pnpm 10
- Docker Desktop

## Setup

1. Copy `.env.example` to `.env`.
2. Start local services:

   ```bash
   docker compose up -d
   ```

3. Install dependencies:

   ```bash
   pnpm install
   ```

4. Start the applications:

   ```bash
   pnpm dev
   ```

Web: http://localhost:3000  
API health: http://localhost:4000/api/v1/health

## Workspace

```text
apps/
  web/       Next.js citizen-facing application
  api/       NestJS API
packages/
  shared/    Shared contracts and utilities (next milestone)
```

## Engineering rules

- Never commit `.env`, credentials, API keys or production data.
- Enforce authorization in the API; frontend route guards are not security boundaries.
- Validate all input at API boundaries.
- Keep request status transitions in the backend domain layer.
- Add tests with every feature.
- Use migrations for database changes.
- Do not merge another implementation until architecture, data models and tests have been reviewed.

## Initial scope

The foundation currently provides the workspace, local PostgreSQL/Redis services, a basic dark landing page and an API health endpoint. Authentication, request workflows, uploads, AI and admin operations are not implemented yet.
