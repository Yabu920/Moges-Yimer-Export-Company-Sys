# Moges Yimer Beyene Coffee

Private bilingual MVP for domestic Ethiopian coffee buyers and international importers.

- The English site has Home, About Us, Products, Product Details, Services, and Contact pages. The corresponding Amharic pages are under `/am`.
- `/admin` creates, edits, publishes, and hides products and shows the 100 most recent inquiries. Product detail and service links preselect the relevant fields on Contact.
- `ADMIN_EMAIL` is the owner email configured in the deployment environment. Admin access requires verified Sites identity and a matching email. Keep identity behind the authenticated Sites gateway.
- D1 stores the catalog and inquiries. Buyer inquiries enter the admin inbox; there is no sales email delivery configured.
- Photos came from the client attachments supplied by Yabu. The favicon is a temporary coffee-bean mark. Exact farm location, acreage, variety, grade, processing methods, prices and certifications can be added once confirmed by the business.

Run `npm ci`, `npm run db:generate` after schema changes, and `npm run build`. The hosting manifest declares the `DB` binding. For a local D1 instance, apply the SQL in `drizzle/` in migration order using the generated `dist/server/wrangler.json` and start the built worker with `npm run start`. Local storage is separate from hosted storage.
