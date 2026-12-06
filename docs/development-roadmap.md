# Modern Immersive implementation
Design basis: latest Google Stitch export (44 public and 42 CMS HTML layouts); design-only HTML is not production code. User approved public design and authorized completing remaining CMS designs independently.
## Phase 1 (this branch)
- Public visual tokens, cinematic hero using existing repository media, featured catalog from published products, origin/quality band.
- CMS cool-gray/white shell, overview, existing catalog editor and inquiry inbox. Existing server authentication remains mandatory.
- Explicit publication opt-in for catalog write.
- Existing routes and data are preserved; no new migrations in this phase.
## Remaining phases
1. Complete public routes: farm, sustainability, gallery, journal and detail, FAQ, separate sample and RFQ flows, search, approved legal copy. Unify header/footer and responsive layouts; do not invent stock, certifications or farm claims.
2. Versioned content schema (pages, sections, translations, revisions, media references), typed section registry, draft preview and atomic publishing; product categories, lots, origins/farms, quality/certifications, navigation/footer manager (missing in Stitch).
3. Authenticated media uploads with file signatures, limits, private storage for drafts, safe public delivery and usage checks. Select a deployment-compatible storage provider before implementation.
4. Multi-product inquiry basket, validated sample/RFQ submissions, references, status history, assignments, quotation records, email notifications. Avoid fake success states.
5. Replace hosting-specific admin authentication only after deployment requirements are confirmed; server-side RBAC, CSRF, rate limits, audit trails, backups and restore tests.
6. Full bilingual parity, SEO after approved content, WCAG AA checks, mobile E2E tests, Lighthouse and security verification.
## Design constraints
Public: forest #102B21, white, ivory #F7F4EC, muted gold #C4A477. CMS: white and cool gray #F5F7FA, forest sidebar, emerald actions. Existing locally hosted Fraunces is used as temporary editorial serif until Cormorant is available.
## Verification
Run npm ci, npm run lint, npx tsc --noEmit, npm run build in a compatible Node 22+ environment. Apply existing D1 migrations before local database smoke tests. Test English/Amharic homepage, mobile nav, published/draft visibility, authenticated catalog save, inquiry inbox and unauthenticated access. No production readiness claim until these pass.
