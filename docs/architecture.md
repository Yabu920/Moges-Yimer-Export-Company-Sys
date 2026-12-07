# Architecture and development plan

## Design baseline
Latest Stitch package: 22 public desktop/mobile pairs and 21 CMS desktop/mobile pairs. Public palette forest #102B21, white, ivory #F7F4EC, gold #C4A477; Cormorant Garamond and Manrope. CMS white #FFFFFF and cool gray #F5F7FA, forest sidebar, emerald #16865D accent, Inter. No cream workspace background. Missing CMS references will be authored in the same visual system.

## Stack decision
Standard Next.js App Router + TypeScript + React; CSS design tokens and component-scoped classes. Proposed next phase: PostgreSQL + Prisma, self-hosted server-side authentication with secure sessions and explicit roles, S3-compatible media storage. Confirm deployment and database provider before production migration. No hosting-specific identity dependencies. CSS is used directly in this foundation; Tailwind can be introduced if needed.

## Implementation phases
1. Fresh foundation: public shell, homepage, localized core routes, CMS visual shell. This commit.
2. Complete public UI: verified coffee catalog and detail, farm, sustainability, gallery, journal/article, FAQ, search, legal and error states; all responsive. Add approved content and imagery, not invented awards/stock/quality figures.
3. Database and auth: users, sessions, role permissions, content translations, revisions, pages/sections, products/categories, coffee lots, farms/origins, quality reports, certificates, media, inquiry/quotation records, audit history.
4. Secure CMS: page builder, draft/preview/publish, media uploads, product/lot editors, translations, navigation, SEO and settings.
5. Buyer workflows: persistent inquiry basket, sample/RFQ forms, server validation, database-backed confirmation, notifications and status histories.
6. Production verification: dependency lock and security audit, tests, a11y, mobile, SEO and performance, backup/restore and deployment.

## Security
No fabricated success messages, no simulated authentication accepted as real. Admin preview is development-only. Actual admin access must require a verified server-side session and authorization for every privileged read/write. Use secure cookie settings, CSRF defenses, throttling and upload validation. Indexing remains disabled until verified content and launch approval.

## Verification
Build, lint and type checks have not been executed in the authoring environment (npm DNS unavailable). Local smoke test: /en, /am, /en/coffee, /en/buyer-center, /en/sample, /en/rfq, /admin (dev only), unknown route (404), mobile navigation and language switches. Production /admin must return 404 until real auth is implemented.
