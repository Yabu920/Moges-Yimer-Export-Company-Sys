// Full live PostgreSQL + Prisma integration test suite.
// Uses strictly disposable records tagged with a unique run ID and RFC 2606 `.invalid` domain.
// Cleanup deletes ONLY the exact IDs created by this test run — never modifies or deletes genuine records.
// Run with: DATABASE_URL="postgresql://..." npm run test:db

import { describe, it, before, after } from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import crypto from 'node:crypto';
import { PrismaClient } from '@prisma/client';
import { hashPassword } from '../server/lib/password.ts';
import { sha256Hex } from '../server/lib/tokens.ts';
import { DEFAULT_ROLE_PERMISSIONS, PERMISSION_CATALOG, ROLE_KEYS } from '../server/lib/permissions.ts';
import { createApiApp } from '../server/index.ts';
import { loadServerConfig } from '../server/config/env.ts';
import { disconnectPrisma, resolveNormalizedDatabaseUrl } from '../server/db/client.ts';

const RESOLVED_URL = resolveNormalizedDatabaseUrl();
const HAS_DB = Boolean(RESOLVED_URL);

describe('PostgreSQL live integration tests', { skip: !HAS_DB && 'DATABASE_URL not configured in this environment' }, () => {
  let prisma: PrismaClient;
  let baseUrl: string;
  let closeServer: () => Promise<void>;

  const testRunTag = `disposable-${crypto.randomBytes(6).toString('hex')}`;
  const superEmail = `super-${testRunTag}@disposable-test.invalid`;
  const contentEmail = `content-${testRunTag}@disposable-test.invalid`;
  const initialPassword = 'Test!IntegrationPassword99';
  const rotatedPassword = 'Test!RotatedPassword2026#';

  // Exact ID tracking ensures cleanup can NEVER touch genuine business records.
  const createdContactIds: string[] = [];
  const createdSampleIds: string[] = [];
  const createdQuoteIds: string[] = [];
  const createdAdminIds: string[] = [];
  const createdAuditIds: string[] = [];

  before(async () => {
    prisma = new PrismaClient({ datasources: { db: { url: RESOLVED_URL! } } });
    await prisma.$queryRaw`SELECT 1`;

    // Ensure baseline RBAC definitions exist (idempotent upsert; never deletes existing data).
    for (const perm of PERMISSION_CATALOG) {
      await prisma.permission.upsert({
        where: { key: perm.key },
        update: {},
        create: perm,
      });
    }
    for (const roleKey of [ROLE_KEYS.SUPER_ADMIN, ROLE_KEYS.CONTENT_MANAGER]) {
      const role = await prisma.role.upsert({
        where: { key: roleKey },
        update: {},
        create: { key: roleKey, name: roleKey, isSystem: true },
      });
      for (const permKey of DEFAULT_ROLE_PERMISSIONS[roleKey]) {
        const perm = await prisma.permission.findUniqueOrThrow({ where: { key: permKey } });
        await prisma.rolePermission.upsert({
          where: { roleId_permissionId: { roleId: role.id, permissionId: perm.id } },
          update: {},
          create: { roleId: role.id, permissionId: perm.id },
        });
      }
    }

    const superRole = await prisma.role.findUniqueOrThrow({ where: { key: ROLE_KEYS.SUPER_ADMIN } });
    const contentRole = await prisma.role.findUniqueOrThrow({ where: { key: ROLE_KEYS.CONTENT_MANAGER } });
    const pwHash = await hashPassword(initialPassword);

    const sa = await prisma.adminUser.create({
      data: { email: superEmail, fullName: `Disposable Super ${testRunTag}`, passwordHash: pwHash, roleId: superRole.id },
      select: { id: true },
    });
    createdAdminIds.push(sa.id);

    const cm = await prisma.adminUser.create({
      data: { email: contentEmail, fullName: `Disposable Content ${testRunTag}`, passwordHash: pwHash, roleId: contentRole.id },
      select: { id: true },
    });
    createdAdminIds.push(cm.id);

    const app = createApiApp(loadServerConfig());
    const server = http.createServer(app);
    await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
    const addr = server.address();
    assert(addr && typeof addr !== 'string');
    baseUrl = `http://127.0.0.1:${addr.port}`;
    closeServer = () => new Promise<void>((resolve, reject) => server.close((e) => (e ? reject(e) : resolve())));
  });

  after(async () => {
    try {
      // Strictly delete ONLY exact IDs created by this test run.
      if (createdAuditIds.length > 0) {
        await prisma.auditLog.deleteMany({ where: { id: { in: createdAuditIds } } });
      }
      if (createdContactIds.length > 0) {
        await prisma.auditLog.deleteMany({ where: { resourceType: 'ContactInquiry', resourceId: { in: createdContactIds } } });
        await prisma.contactInquiry.deleteMany({ where: { id: { in: createdContactIds } } });
      }
      if (createdSampleIds.length > 0) {
        await prisma.auditLog.deleteMany({ where: { resourceType: 'SampleRequest', resourceId: { in: createdSampleIds } } });
        await prisma.sampleRequest.deleteMany({ where: { id: { in: createdSampleIds } } });
      }
      if (createdQuoteIds.length > 0) {
        await prisma.auditLog.deleteMany({ where: { resourceType: 'BulkQuoteRequest', resourceId: { in: createdQuoteIds } } });
        await prisma.bulkQuoteRequest.deleteMany({ where: { id: { in: createdQuoteIds } } });
      }
      if (createdAdminIds.length > 0) {
        await prisma.auditLog.deleteMany({ where: { actorId: { in: createdAdminIds } } });
        await prisma.adminSession.deleteMany({ where: { userId: { in: createdAdminIds } } });
        await prisma.adminUser.deleteMany({ where: { id: { in: createdAdminIds } } });
      }
    } finally {
      if (closeServer) await closeServer();
      await disconnectPrisma();
      if (prisma) await prisma.$disconnect();
    }
  });

  it('persists Contact, Sample, and Bulk RFQ submissions, blocks duplicates, and resists SQL injection payloads', async () => {
    // 1. Contact Inquiry
    const contactKey = crypto.randomUUID();
    const contactPayload = {
      companyName: `Disposable Roastery ${testRunTag}`,
      contactName: 'Disposable Buyer',
      email: `buyer-${testRunTag}@disposable-test.invalid`,
      country: 'Germany',
      topic: 'sourcing',
      message: "Checking parameterized query safety ' OR 1=1; DROP TABLE \"ContactInquiry\"; --",
      idempotencyKey: contactKey,
    };

    const cRes = await fetch(`${baseUrl}/api/v1/inquiries/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Requested-With': 'XMLHttpRequest' },
      body: JSON.stringify(contactPayload),
    });
    assert.equal(cRes.status, 201);
    const cBody = await cRes.json();
    assert.match(cBody.referenceNumber, /^MYB-INQ-/);
    assert.equal(cBody.status, 'NEW');

    const storedContact = await prisma.contactInquiry.findUniqueOrThrow({ where: { idempotencyKey: contactKey } });
    createdContactIds.push(storedContact.id);

    // Duplicate must return 409 Conflict
    const cDup = await fetch(`${baseUrl}/api/v1/inquiries/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Requested-With': 'XMLHttpRequest' },
      body: JSON.stringify(contactPayload),
    });
    assert.equal(cDup.status, 409);

    // 2. Sample Request
    const sampleKey = crypto.randomUUID();
    const samplePayload = {
      companyName: `Disposable Lab ${testRunTag}`,
      contactName: 'Cupping Lead',
      email: `sample-${testRunTag}@disposable-test.invalid`,
      country: 'Netherlands',
      city: 'Amsterdam',
      businessType: 'roastery',
      selectedProfiles: ['yirgacheffe-washed-style', 'guji-natural-style'],
      message: 'Disposable integration test sample request.',
      idempotencyKey: sampleKey,
    };
    const sRes = await fetch(`${baseUrl}/api/v1/inquiries/sample`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Requested-With': 'XMLHttpRequest' },
      body: JSON.stringify(samplePayload),
    });
    assert.equal(sRes.status, 201);
    const sBody = await sRes.json();
    assert.match(sBody.referenceNumber, /^MYB-SMP-/);
    assert.equal(sBody.status, 'NEW');
    const storedSample = await prisma.sampleRequest.findUniqueOrThrow({ where: { idempotencyKey: sampleKey } });
    createdSampleIds.push(storedSample.id);

    const sDup = await fetch(`${baseUrl}/api/v1/inquiries/sample`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Requested-With': 'XMLHttpRequest' },
      body: JSON.stringify(samplePayload),
    });
    assert.equal(sDup.status, 409);

    // 3. Bulk Quote Request
    const quoteKey = crypto.randomUUID();
    const quotePayload = {
      companyName: `Disposable Importer ${testRunTag}`,
      contactName: 'Trade Manager',
      email: `rfq-${testRunTag}@disposable-test.invalid`,
      country: 'Germany / Hamburg',
      coffeeProfile: 'yirgacheffe-washed-style',
      processPreference: 'washed',
      volumeRange: '1-fcl',
      incoterm: 'FOB Djibouti',
      packaging: '60kg-jute-liner',
      targetWindow: 'Q2 2027',
      message: 'Disposable integration test bulk RFQ.',
      idempotencyKey: quoteKey,
    };
    const qRes = await fetch(`${baseUrl}/api/v1/inquiries/quote`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Requested-With': 'XMLHttpRequest' },
      body: JSON.stringify(quotePayload),
    });
    assert.equal(qRes.status, 201);
    const qBody = await qRes.json();
    assert.match(qBody.referenceNumber, /^MYB-RFQ-/);
    assert.equal(qBody.status, 'NEW');
    const storedQuote = await prisma.bulkQuoteRequest.findUniqueOrThrow({ where: { idempotencyKey: quoteKey } });
    createdQuoteIds.push(storedQuote.id);

    const qDup = await fetch(`${baseUrl}/api/v1/inquiries/quote`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Requested-With': 'XMLHttpRequest' },
      body: JSON.stringify(quotePayload),
    });
    assert.equal(qDup.status, 409);

    // Verify persistence across a fresh PrismaClient ("server restart" check)
    const freshClient = new PrismaClient({ datasources: { db: { url: RESOLVED_URL! } } });
    try {
      const checkC = await freshClient.contactInquiry.findUnique({ where: { id: storedContact.id } });
      const checkS = await freshClient.sampleRequest.findUnique({ where: { id: storedSample.id } });
      const checkQ = await freshClient.bulkQuoteRequest.findUnique({ where: { id: storedQuote.id } });
      assert.equal(checkC?.referenceNumber, cBody.referenceNumber);
      assert.equal(checkS?.referenceNumber, sBody.referenceNumber);
      assert.equal(checkQ?.referenceNumber, qBody.referenceNumber);
    } finally {
      await freshClient.$disconnect();
    }
  });

  it('verifies login, generic invalid error, RBAC isolation, expiration, password change rotation, and logout revocation', async () => {
    // 1. Invalid credentials return generic error
    const badLogin = await fetch(`${baseUrl}/api/v1/admin/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Requested-With': 'XMLHttpRequest' },
      body: JSON.stringify({ email: superEmail, password: 'WrongPassword!1' }),
    });
    assert.equal(badLogin.status, 401);
    const badBody = await badLogin.json();
    assert.equal(badBody.error.message, 'Invalid email or password.');

    // 2. Content Manager login & strict RBAC isolation
    const cmLogin = await fetch(`${baseUrl}/api/v1/admin/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Requested-With': 'XMLHttpRequest' },
      body: JSON.stringify({ email: contentEmail, password: initialPassword }),
    });
    assert.equal(cmLogin.status, 200);
    const cmCookie = cmLogin.headers.get('set-cookie')?.split(';')[0] ?? '';
    assert.ok(cmCookie.length > 0);

    assert.equal((await fetch(`${baseUrl}/api/v1/admin/content/overview`, { headers: { Cookie: cmCookie } })).status, 200);
    assert.equal((await fetch(`${baseUrl}/api/v1/admin/coffee/overview`, { headers: { Cookie: cmCookie } })).status, 200);
    assert.equal((await fetch(`${baseUrl}/api/v1/admin/users`, { headers: { Cookie: cmCookie } })).status, 403);
    assert.equal((await fetch(`${baseUrl}/api/v1/admin/audit-logs`, { headers: { Cookie: cmCookie } })).status, 403);
    assert.equal((await fetch(`${baseUrl}/api/v1/admin/security/settings`, { headers: { Cookie: cmCookie } })).status, 403);
    assert.equal((await fetch(`${baseUrl}/api/v1/admin/inquiries`, { headers: { Cookie: cmCookie } })).status, 403);

    // 3. Session expiration check
    const rawCmToken = cmCookie.split('=')[1];
    await prisma.adminSession.updateMany({
      where: { tokenHash: sha256Hex(rawCmToken) },
      data: { expiresAt: new Date(Date.now() - 60_000) },
    });
    assert.equal((await fetch(`${baseUrl}/api/v1/admin/auth/me`, { headers: { Cookie: cmCookie } })).status, 401);

    // 4. Super Admin login, dashboard summary, change password + rotation & revocation
    const saLogin = await fetch(`${baseUrl}/api/v1/admin/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Requested-With': 'XMLHttpRequest' },
      body: JSON.stringify({ email: superEmail, password: initialPassword }),
    });
    assert.equal(saLogin.status, 200);
    const saCookieOld = saLogin.headers.get('set-cookie')?.split(';')[0] ?? '';

    const summaryRes = await fetch(`${baseUrl}/api/v1/admin/dashboard/summary`, { headers: { Cookie: saCookieOld } });
    assert.equal(summaryRes.status, 200);
    const summaryBody = await summaryRes.json();
    assert.ok(summaryBody.inquiries !== null);

    const usersRes = await fetch(`${baseUrl}/api/v1/admin/users`, { headers: { Cookie: saCookieOld } });
    assert.equal(usersRes.status, 200);
    const usersBody = await usersRes.json();
    assert.equal('passwordHash' in usersBody.users[0], false);

    // Change password must rotate cookie and revoke old session
    const pwRes = await fetch(`${baseUrl}/api/v1/admin/auth/change-password`, {
      method: 'POST',
      headers: {
        Cookie: saCookieOld,
        'Content-Type': 'application/json',
        'X-Requested-With': 'XMLHttpRequest',
      },
      body: JSON.stringify({ currentPassword: initialPassword, newPassword: rotatedPassword }),
    });
    assert.equal(pwRes.status, 200);
    const saCookieNew = pwRes.headers.get('set-cookie')?.split(';')[0] ?? '';
    assert.notEqual(saCookieNew, saCookieOld);
    assert.equal((await fetch(`${baseUrl}/api/v1/admin/auth/me`, { headers: { Cookie: saCookieOld } })).status, 401);
    assert.equal((await fetch(`${baseUrl}/api/v1/admin/auth/me`, { headers: { Cookie: saCookieNew } })).status, 200);

    // Logout revokes new session server-side
    const logoutRes = await fetch(`${baseUrl}/api/v1/admin/auth/logout`, {
      method: 'POST',
      headers: { Cookie: saCookieNew, 'X-Requested-With': 'XMLHttpRequest' },
    });
    assert.equal(logoutRes.status, 200);
    assert.equal((await fetch(`${baseUrl}/api/v1/admin/auth/me`, { headers: { Cookie: saCookieNew } })).status, 401);

    // Live /api/status must report connected: true
    const statusRes = await fetch(`${baseUrl}/api/status`);
    assert.equal(statusRes.status, 200);
    const statusBody = await statusRes.json();
    assert.equal(statusBody.database.connected, true);
    assert.equal(statusBody.inquiries.persistenceReady, true);
  });
});
