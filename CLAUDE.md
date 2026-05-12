# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

```bash
npm run dev          # Start development server
npm run build        # Production build
npm run lint         # Lint

npm run db:push      # Apply schema to DB (no migration files)
npm run db:studio    # Open Drizzle Studio GUI
npm run db:generate  # Generate migration files
npm run db:migrate   # Run migrations
```

## Architecture

Single-page lead capture form built with Next.js 16, React 19, Drizzle ORM, and PostgreSQL.

**Data flow:**
- `src/app/page.tsx` — renders `<LeadForm />` centered on screen
- `src/app/components/LeadForm.tsx` — client component using `useActionState` to call the server action
- `src/app/actions.ts` — server action (`submitLead`) that validates and inserts into DB
- `src/db/schema.ts` — `leads` table: `id`, `name`, `email` (unique), `phone`, `createdAt`
- `src/db/index.ts` — Drizzle client using `node-postgres` pool, reads `DATABASE_URL` env var

**Environment variables required:**
- `DATABASE_URL` — PostgreSQL connection string (used at runtime)
- `DIRECT_URL` — PostgreSQL direct connection string (used by drizzle-kit CLI)
