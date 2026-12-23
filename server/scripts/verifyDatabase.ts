// Read-only database verification script for Phase 3B.
// Confirms expected tables, seed roles/permissions, and RLS posture without printing credentials or modifying data.
// Run locally with private DATABASE_URL: npm run db:verify

import { PrismaClient } from '@prisma/client';
import { resolveNormalizedDatabaseUrl } from '../db/client.ts';
import { PERMISSION_CATALOG, ROLE_KEYS } from '../lib/permissions.ts';

const EXPECTED_TABLES = [
  'Role',
  'Permission',
  'RolePermission',
  'AdminUser',
  'AdminSession',
  'Page',
  'PageSection',
  'Translation',
  'MediaAsset',
  'CoffeeCategory',
  'CoffeeOrigin',
  'Farm',
  'CoffeeProduct',
  'CoffeeLot',
  'QualitySpecification',
  'Certification',
  'CoffeeProductCertification',
  'JournalArticle',
  'FaqCategory',
  'FaqEntry',
  'NavigationItem',
  'SiteSetting',
  'SampleRequest',
  'BulkQuoteRequest',
  'ContactInquiry',
  'AuditLog',
];

async function main(): Promise<void> {
  const url = resolveNormalizedDatabaseUrl();
  if (!url) {
    console.error('Error: DATABASE_URL is not configured.');
    process.exit(1);
  }

  const prisma = new PrismaClient({ datasources: { db: { url } } });
  try {
    await prisma.$queryRaw`SELECT 1`;
    console.log('Database connectivity: OK');

    const tables = await prisma.$queryRaw<Array<{ tablename: string; rowsecurity: boolean }>>`
      SELECT tablename, rowsecurity
      FROM pg_tables
      WHERE schemaname = 'public'
      ORDER BY tablename
    `;
    const tableMap = new Map(tables.map((t) => [t.tablename, t.rowsecurity]));

    const missing = EXPECTED_TABLES.filter((t) => !tableMap.has(t));
    if (missing.length > 0) {
      console.error('Missing tables:', missing.join(', '));
      process.exit(1);
    }
    console.log(`Schema tables verified: ${EXPECTED_TABLES.length}/${EXPECTED_TABLES.length}`);

    const rlsDisabled = EXPECTED_TABLES.filter((t) => !tableMap.get(t));
    if (rlsDisabled.length > 0) {
      console.warn('RLS NOT enabled on:', rlsDisabled.join(', '));
    } else {
      console.log(`RLS enabled: ${EXPECTED_TABLES.length}/${EXPECTED_TABLES.length}`);
    }

    const [roleCount, permCount, originCount, productCount, faqCount, pageCount, superAdminCount] =
      await Promise.all([
        prisma.role.count({ where: { key: { in: [ROLE_KEYS.SUPER_ADMIN, ROLE_KEYS.CONTENT_MANAGER] } } }),
        prisma.permission.count(),
        prisma.coffeeOrigin.count(),
        prisma.coffeeProduct.count(),
        prisma.faqEntry.count(),
        prisma.page.count(),
        prisma.adminUser.count({ where: { role: { key: ROLE_KEYS.SUPER_ADMIN } } }),
      ]);

    console.log(`Seed roles: ${roleCount}/2`);
    console.log(`Seed permissions: ${permCount}/${PERMISSION_CATALOG.length}`);
    console.log(`Seed origins: ${originCount}, products: ${productCount}, FAQs: ${faqCount}, pages: ${pageCount}`);
    console.log(`Super Admin accounts present: ${superAdminCount > 0 ? 'YES (' + superAdminCount + ')' : 'NO (run npm run admin:create)'}`);
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((err) => {
  const code = err && typeof err === 'object' && 'code' in err ? String((err as { code: unknown }).code) : 'UNKNOWN';
  console.error('Verification failed with code:', code);
  process.exit(1);
});
