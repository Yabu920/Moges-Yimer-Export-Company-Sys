# Moges Yimer Beyene Coffee Exporter — Platform

**Phase 3: PostgreSQL/Prisma Architecture, Authentication, RBAC, Admin Foundation & Public Form Persistence**

## Overview

This repository houses the full-stack **Moges Yimer Beyene Coffee Exporter** platform (*"Rooted in Ethiopia. Grown for the World."*), built with React 19, Vite, TypeScript, Tailwind CSS v4, React Router, Express 5, Zod, and Prisma ORM for PostgreSQL.

All Phase 1 and Phase 2 public website functionality, responsive layouts, bilingual (EN / አማ) content, design tokens (`#102B21`, `#FFFFFF`, `#F5F7FA`, `#16865D`, restrained muted gold accents; no cream/beige/ivory), and the untouched Google Stitch reference directory are preserved. Static design previews at `/design-preview` are strictly restricted to development environments.

## Database Configuration & Migrations (Supabase PostgreSQL + Prisma)

1. In Supabase, copy the **Session Pooler** URI (port `5432`, IPv4-compatible, supports both Prisma queries and migrations) or the **Transaction Pooler** URI (port `6543`, with `?pgbouncer=true&sslmode=require`) and store it in your server-side `DATABASE_URL` secret (see `.env.example`). **Never commit real credentials or expose `DATABASE_URL` to the browser.**
   - Note: `server/db/client.ts` automatically trims accidental quotes/whitespace, enforces `sslmode=require` on `*.supabase.co` / `*.supabase.com`, and adds `pgbouncer=true` on port `6543` transaction poolers.
2. Apply both version-controlled migrations:
   - `prisma/migrations/0001_init/migration.sql` (26 relational tables, enums, indexes, and foreign keys)
   - `prisma/migrations/0002_supabase_security_lockdown/migration.sql` (enables default-deny RLS on all 26 tables and revokes `PUBLIC` / `anon` / `authenticated` PostgREST Data API privileges)
   ```bash
   npx prisma migrate deploy
   ```
   For local schema evolution during development:
   ```bash
   npm run db:migrate:dev
   ```
3. Run the safe, idempotent seed script (seeds roles, granular permissions, initial reference origins/categories/profiles, FAQs, pages, and site settings — **never** seeds hardcoded admin passwords):
   ```bash
   npm run db:seed
   ```
4. Bootstrap the **one-time initial Super Admin** securely via private environment variables:
   ```bash
   INITIAL_ADMIN_EMAIL="admin@yourdomain.com" \
   INITIAL_ADMIN_PASSWORD="YourStrong!Password123" \
   INITIAL_ADMIN_NAME="Moges Yimer Admin" \
   npm run admin:create
   ```
   The script enforces strong password rules, hashes with Node `crypto.scrypt` (random salt + timing-safe comparison), records an audit log, and refuses to run again once a Super Admin exists. Public admin registration is permanently disabled.
5. Verify schema, RLS lockdown, and seed counts (read-only, prints no credentials):
   ```bash
   npm run db:verify
   ```
6. **If AI Studio secrets are scoped only to the main server process (not CLI subprocesses):** run steps 2–5 and `npm run test:db` from a trusted local shell (or CI/CD runner) pointing `DATABASE_URL` to your Supabase PostgreSQL instance via a temporary environment variable or untracked `.env` file. Do **not** create public migration/seed/setup HTTP endpoints or copy secrets into tracked files.

### Supabase Security Hardening

- Disable the unused Supabase **Data API** in **Project Settings → API** if this Express backend is the sole database consumer.
- Migration `0002_supabase_security_lockdown` enables default-deny Row Level Security (`ENABLE ROW LEVEL SECURITY` with zero permissive `anon`/`authenticated` policies) on all 26 tables and revokes schema/table/sequence/function grants from `PUBLIC`, `anon`, and `authenticated`.
- For production least privilege, apply migrations with the database owner role and run the Express server under a dedicated non-owner role granted only `SELECT, INSERT, UPDATE, DELETE` on application tables (no DDL permissions).

## Environment Variables

See `.env.example`:

- `PORT` — HTTP server port (default `3000`).
- `NODE_ENV` — `development` or `production` (`design-preview` is disabled when `production`).
- `DATABASE_URL` — PostgreSQL connection string (**required** for persistence, admin login, and public form saving).
- `SESSION_SECRET` — Optional HMAC secret for privacy-preserving IP hashing (falls back to ephemeral in-memory random bytes).
- `SESSION_TTL_HOURS` — Session expiration window in hours (default `8`).
- `LOGIN_MAX_FAILED_ATTEMPTS` — Consecutive failures before temporary lockout (default `5`).
- `LOGIN_LOCKOUT_MINUTES` — Temporary lockout duration in minutes (default `15`).
- `ALLOWED_ORIGINS` — Optional comma-separated extra trusted origins for CORS/CSRF.
- `INITIAL_ADMIN_EMAIL`, `INITIAL_ADMIN_PASSWORD`, `INITIAL_ADMIN_NAME` — Used strictly once when running `npm run admin:create`.

## Implemented API Routes

- `GET /api/health` — Sanitized liveness probe (no secrets, hostnames, or DB details).
- `GET /api/status` — Honest PostgreSQL connectivity, auth, inquiry persistence, and preview status.
- `POST /api/v1/inquiries/contact` — Validated, sanitized, rate-limited, honeypot-protected contact inquiry persistence (`idempotencyKey` prevents duplicates, issues `MYB-INQ-*` reference, `status: NEW`).
- `POST /api/v1/inquiries/sample` — Same safeguards for sample requests (`MYB-SMP-*`).
- `POST /api/v1/inquiries/quote` — Same safeguards for bulk RFQs (`MYB-RFQ-*`).
- `POST /api/v1/admin/auth/login` — Rate-limited login, lockout tracking, generic invalid-credential message, DB session creation, HttpOnly cookie (`Secure; SameSite=None; Partitioned` over HTTPS).
- `POST /api/v1/admin/auth/logout` — CSRF-checked server-side session revocation & cookie clearing.
- `GET /api/v1/admin/auth/me` — Authenticated session user profile & permissions (no hashes/tokens).
- `POST /api/v1/admin/auth/change-password` — Verifies current password, enforces strength, updates hash, revokes all prior sessions, rotates active cookie.
- `ALL /api/v1/admin/auth/register` — Returns `403` (disabled).
- `GET /api/v1/admin/dashboard/summary` — `dashboard:read` (DB counts filtered by role permissions).
- `GET /api/v1/admin/content/overview` — `content:read` (`SUPER_ADMIN`, `CONTENT_MANAGER`).
- `GET /api/v1/admin/coffee/overview` — `coffee:read` (`SUPER_ADMIN`, `CONTENT_MANAGER`).
- `GET /api/v1/admin/inquiries` — `inquiries:read` (`SUPER_ADMIN` only).
- `GET /api/v1/admin/users` — `users:read` (`SUPER_ADMIN` only; never returns password hashes).
- `GET /api/v1/admin/security/settings` — `security:manage` (`SUPER_ADMIN` only).
- `GET /api/v1/admin/audit-logs` — `audit:read` (`SUPER_ADMIN` only).
- `ALL /api/v1/{products,origins,articles,cms}/*` — Honest `501` placeholders for Phase 4.

## Admin Console Foundation

- `/admin/login` — Authenticated sign-in view with honest PostgreSQL connectivity notice.
- `/admin` — Protected dashboard overview (white/cool-gray surface, forest-green sidebar with **six collapsible groups**: Overview, Website Management, Coffee Management, Buyer Management, Media Library, Settings).
- `/admin/account` — Account & Change Password page.
- `/admin/settings/security` — Super Admin-only users, active sessions, and audit logs view.
- `/admin/modules/:group/:item` — Phase 4 placeholder boundaries inside the authenticated shell.

## Verification & Tests

```bash
npm run dev          # Express + Vite server on 0.0.0.0:3000
npm run typecheck    # Strict TypeScript checks (client + server)
npm run lint         # TypeScript lint verification
npm run build        # Production Vite build
npm run db:verify    # Read-only verification of tables, RLS, seed, and admin state
npm test             # Unit, password, RBAC, Zod, CSRF, URL normalization, and HTTP security tests
npm run test:db      # Live PostgreSQL integration suite using disposable RFC 2606 records (requires DATABASE_URL)
```

## Remaining Limitations & Deferred Phases

- **Live PostgreSQL execution**: `DATABASE_URL` is injected into the running server process (`configured: true`) but currently unreachable/failing the `SELECT 1` probe (`connected: false`) and is not exposed to CLI subprocesses. Migrations, seeding, initial Super Admin creation, and `npm run test:db` must be run once the `DATABASE_URL` connectivity issue is resolved (using a trusted local shell if CLI subprocesses lack the secret).
- **Transitive Prisma CLI advisories**: `prisma@6.19.3` (latest `6.x`) exact-pins `@prisma/config@6.19.3` -> `deepmerge-ts@7.1.5` (`GHSA-ggr8-5vv4-36mx`) and `effect@3.21.0` (`GHSA-7589-6fvf-x4pw`). Even Prisma `7.10.1` (a major breaking upgrade) still exact-pins `effect@3.20.0`. Neither package runs in Express request handlers or the React client bundle — they are strictly CLI config dependencies. Track upstream Prisma releases for non-breaking fixes.
- **Phase 4 (deferred)**: Full CMS CRUD modules (website pages, translations, coffee products/lots/origins, journal, FAQs, media uploads, buyer inquiry status workflows, and admin user creation UI).
- **Phase 5 (deferred)**: Automated SMTP/email notifications and advanced buyer workflows.
- **Rate limiting**: Currently uses an ephemeral sliding-window throttler suitable for single-instance deployment; pair with Redis or edge rate limiting for multi-instance production scaling.
