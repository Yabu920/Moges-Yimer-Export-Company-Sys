# Moges Yimer Coffee Exporter — clean rebuild

Independent Next.js App Router project. No ChatGPT Sites/Vinext runtime, Cloudflare bindings or legacy application code. The approved Stitch design is the reference, not copied HTML.

## Run on Windows / Git Bash
Node.js 22.13+ recommended.

```bash
npm install
npm run dev
```

Open http://localhost:3000 (redirects to /en), /am for Amharic, and /admin for the development-only CMS visual preview.

```bash
npm run typecheck
npm run lint
npm run build
```

The lockfile is not yet generated because the author's execution environment cannot reach npm. Run npm install and commit the generated package-lock.json after successful checks. Do not use npm ci before a lockfile exists.

## Scope of this commit
New project setup, bilingual homepage, eight additional core content/buyer routes plus RFQ, shared navigation, locally stored coffee images, public design tokens, no-cream CMS preview, responsive layouts, base HTTP headers and non-indexable preview metadata. No backend, real authentication, database, upload, or inquiry submission yet. Admin preview is development-only, and contains no private data or working administrative operations. Do not deploy as a completed business site.

Media only: four client coffee photographs recovered from archive/pre-clean-rebuild; no legacy code was reused. Verify usage rights and replace hero photography if the company provides better original imagery.

See docs/architecture.md for the next implementation stages.
