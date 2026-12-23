// Secure initial Super Admin bootstrap script.
// Usage:
//   INITIAL_ADMIN_EMAIL="admin@yourdomain.com" \
//   INITIAL_ADMIN_PASSWORD="Strong!Password123" \
//   INITIAL_ADMIN_NAME="Moges Yimer Admin" \
//   npm run admin:create
//
// Never hardcodes production credentials and refuses to overwrite an existing Super Admin.

import { PrismaClient } from '@prisma/client';
import { hashPassword, validatePasswordStrength } from '../lib/password.ts';
import { normalizeEmail, sanitizeSingleLine } from '../lib/sanitize.ts';
import { ROLE_KEYS, PERMISSION_CATALOG, DEFAULT_ROLE_PERMISSIONS } from '../lib/permissions.ts';
import { resolveNormalizedDatabaseUrl } from '../db/client.ts';

async function ensureSuperAdminRole(prisma: PrismaClient): Promise<string> {
  const existing = await prisma.role.findUnique({ where: { key: ROLE_KEYS.SUPER_ADMIN } });
  if (existing) {
    return existing.id;
  }
  for (const perm of PERMISSION_CATALOG) {
    await prisma.permission.upsert({
      where: { key: perm.key },
      update: { module: perm.module, description: perm.description },
      create: perm,
    });
  }
  const role = await prisma.role.create({
    data: {
      key: ROLE_KEYS.SUPER_ADMIN,
      name: 'Super Admin',
      description: 'Full administrative access including users, roles, security settings, inquiries, and audit logs.',
      isSystem: true,
    },
  });
  for (const permKey of DEFAULT_ROLE_PERMISSIONS.SUPER_ADMIN) {
    const permission = await prisma.permission.findUnique({ where: { key: permKey } });
    if (!permission) continue;
    await prisma.rolePermission.upsert({
      where: { roleId_permissionId: { roleId: role.id, permissionId: permission.id } },
      update: {},
      create: { roleId: role.id, permissionId: permission.id },
    });
  }
  return role.id;
}

async function main(): Promise<void> {
  const normalizedUrl = resolveNormalizedDatabaseUrl();
  if (!normalizedUrl) {
    console.error('Error: DATABASE_URL is not configured.');
    process.exit(1);
  }

  const rawEmail = process.env.INITIAL_ADMIN_EMAIL || '';
  const rawPassword = process.env.INITIAL_ADMIN_PASSWORD || '';
  const rawName = process.env.INITIAL_ADMIN_NAME || 'Super Administrator';

  const email = normalizeEmail(rawEmail);
  const fullName = sanitizeSingleLine(rawName);

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    console.error('Error: Provide a valid INITIAL_ADMIN_EMAIL environment variable.');
    process.exit(1);
  }

  const strength = validatePasswordStrength(rawPassword);
  if (!strength.valid) {
    console.error('Error: INITIAL_ADMIN_PASSWORD does not meet strength requirements:');
    for (const reason of strength.reasons) {
      console.error(`  - ${reason}`);
    }
    process.exit(1);
  }

  const prisma = new PrismaClient({ datasources: { db: { url: normalizedUrl } } });
  try {
    const roleId = await ensureSuperAdminRole(prisma);

    const existingSuperAdmins = await prisma.adminUser.count({
      where: { role: { key: ROLE_KEYS.SUPER_ADMIN } },
    });

    if (existingSuperAdmins > 0) {
      console.error('Refused: A Super Admin account already exists. Initial bootstrap can only run once.');
      process.exit(1);
    }

    const passwordHash = await hashPassword(rawPassword);

    const user = await prisma.adminUser.create({
      data: {
        email,
        fullName,
        passwordHash,
        isActive: true,
        mustChangePassword: false,
        roleId,
        passwordChangedAt: new Date(),
      },
      select: { id: true, email: true, fullName: true },
    });

    await prisma.auditLog.create({
      data: {
        actorId: user.id,
        action: 'ADMIN_BOOTSTRAP_CREATED',
        resourceType: 'AdminUser',
        resourceId: user.id,
        summary: `Initial Super Admin account created for ${user.email}.`,
      },
    });

    console.log(`Initial Super Admin created: ${user.email} (${user.id})`);
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((err) => {
  console.error('Failed to create initial Super Admin:', err instanceof Error ? err.message : 'Unknown error');
  process.exit(1);
});
