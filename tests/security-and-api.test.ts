import { describe, it, before, after } from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import crypto from 'node:crypto';
import {
  hashPassword,
  verifyPassword,
  validatePasswordStrength,
} from '../server/lib/password.ts';
import { generateOpaqueToken, sha256Hex } from '../server/lib/tokens.ts';
import {
  normalizeEmail,
  sanitizeMultiLine,
  sanitizeSingleLine,
} from '../server/lib/sanitize.ts';
import { generateInquiryReference } from '../server/lib/reference.ts';
import {
  DEFAULT_ROLE_PERMISSIONS,
  hasPermission,
  PERMISSIONS,
  ROLE_KEYS,
} from '../server/lib/permissions.ts';
import {
  contactInquirySchema,
  sampleRequestSchema,
  bulkQuoteSchema,
} from '../server/validation/inquiry.ts';
import { createApiApp } from '../server/index.ts';
import type { ServerConfig } from '../server/config/env.ts';
import { resolveNormalizedDatabaseUrl } from '../server/db/client.ts';

function createTestConfig(overrides: Partial<ServerConfig> = {}): ServerConfig {
  return {
    port: 0,
    host: '127.0.0.1',
    nodeEnv: 'test',
    isProduction: false,
    databaseUrlConfigured: false,
    sessionCookieName: 'myb_session',
    sessionTtlHours: 8,
    loginMaxFailedAttempts: 5,
    loginLockoutMinutes: 15,
    designPreviewEnabled: true,
    allowedOrigins: [],
    ...overrides,
  };
}

async function startEphemeralServer(config: ServerConfig): Promise<{ baseUrl: string; close: () => Promise<void> }> {
  const app = createApiApp(config);
  const server = http.createServer(app);
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
  const address = server.address();
  assert(address && typeof address !== 'string');
  return {
    baseUrl: `http://127.0.0.1:${address.port}`,
    close: () => new Promise<void>((resolve, reject) => server.close((err) => (err ? reject(err) : resolve()))),
  };
}

describe('Password hashing & strength validation', () => {
  it('hashes with unique salts and verifies accurately', async () => {
    const pw = 'Strong!Coffee2026#';
    const hashA = await hashPassword(pw);
    const hashB = await hashPassword(pw);
    assert.notEqual(hashA, hashB, 'Salts must be unique per hash');
    assert.ok(hashA.startsWith('scrypt$'));
    assert.equal(await verifyPassword(pw, hashA), true);
    assert.equal(await verifyPassword('WrongPassword!123', hashA), false);
    assert.equal(await verifyPassword(pw, 'invalid-format'), false);
  });

  it('rejects weak passwords and accepts compliant passwords', () => {
    assert.equal(validatePasswordStrength('short1!A').valid, false);
    assert.equal(validatePasswordStrength('alllowercase1234!').valid, false);
    assert.equal(validatePasswordStrength('ALLUPPERCASE1234!').valid, false);
    assert.equal(validatePasswordStrength('NoSpecialChars123').valid, false);
    assert.equal(validatePasswordStrength('NoDigitsHere!abc').valid, false);
    assert.equal(validatePasswordStrength('Ethiopian!Arabica9').valid, true);
  });
});

describe('Tokens, sanitization & reference numbers', () => {
  it('generates opaque tokens and deterministic SHA-256 hashes', () => {
    const token = generateOpaqueToken(32);
    assert.ok(token.length >= 40);
    const hash = sha256Hex(token);
    assert.equal(hash.length, 64);
    assert.notEqual(hash, token);
    assert.equal(sha256Hex(token), hash);
  });

  it('strips control characters and normalizes emails', () => {
    assert.equal(sanitizeSingleLine('  Hello\u0000\nWorld  '), 'Hello World');
    assert.equal(sanitizeMultiLine('Line1\r\n\u0007Line2'), 'Line1\nLine2');
    assert.equal(normalizeEmail('  Buyer@Roastery.COM '), 'buyer@roastery.com');
  });

  it('creates unique formatted inquiry references', () => {
    const refs = new Set<string>();
    for (let i = 0; i < 20; i++) {
      const ref = generateInquiryReference('RFQ');
      assert.match(ref, /^MYB-RFQ-\d{8}-[A-F0-9]{8}$/);
      refs.add(ref);
    }
    assert.equal(refs.size, 20);
  });

  it('normalizes Supabase DATABASE_URL with sslmode=require and pgbouncer=true on port 6543', () => {
    const quoted = '  "postgresql://postgres.ref:pass@aws-0-eu-west-2.pooler.supabase.com:6543/postgres"  ';
    const normalized = resolveNormalizedDatabaseUrl(quoted);
    assert(normalized);
    const parsed = new URL(normalized);
    assert.equal(parsed.searchParams.get('sslmode'), 'require');
    assert.equal(parsed.searchParams.get('pgbouncer'), 'true');

    const sessionPooler = 'postgresql://postgres.ref:pass@aws-0-eu-west-2.pooler.supabase.com:5432/postgres';
    const normalizedSession = resolveNormalizedDatabaseUrl(sessionPooler);
    assert(normalizedSession);
    const parsedSession = new URL(normalizedSession);
    assert.equal(parsedSession.searchParams.get('sslmode'), 'require');
    assert.equal(parsedSession.searchParams.has('pgbouncer'), false);

    assert.equal(resolveNormalizedDatabaseUrl(''), null);
  });
});

describe('RBAC permission matrix isolation', () => {
  it('isolates privileged permissions from Content Manager', () => {
    const superPerms = new Set(DEFAULT_ROLE_PERMISSIONS[ROLE_KEYS.SUPER_ADMIN]);
    const contentPerms = new Set(DEFAULT_ROLE_PERMISSIONS[ROLE_KEYS.CONTENT_MANAGER]);

    assert.equal(hasPermission(superPerms, PERMISSIONS.USERS_MANAGE), true);
    assert.equal(hasPermission(superPerms, PERMISSIONS.SECURITY_MANAGE), true);
    assert.equal(hasPermission(superPerms, PERMISSIONS.AUDIT_READ), true);
    assert.equal(hasPermission(superPerms, PERMISSIONS.INQUIRIES_READ), true);

    assert.equal(hasPermission(contentPerms, PERMISSIONS.CONTENT_WRITE), true);
    assert.equal(hasPermission(contentPerms, PERMISSIONS.COFFEE_WRITE), true);
    assert.equal(hasPermission(contentPerms, PERMISSIONS.MEDIA_WRITE), true);

    assert.equal(hasPermission(contentPerms, PERMISSIONS.USERS_READ), false);
    assert.equal(hasPermission(contentPerms, PERMISSIONS.USERS_MANAGE), false);
    assert.equal(hasPermission(contentPerms, PERMISSIONS.SECURITY_MANAGE), false);
    assert.equal(hasPermission(contentPerms, PERMISSIONS.AUDIT_READ), false);
    assert.equal(hasPermission(contentPerms, PERMISSIONS.INQUIRIES_READ), false);
  });
});

describe('Zod inquiry validation schemas', () => {
  it('accepts valid payloads and rejects invalid emails/missing fields', () => {
    const validContact = contactInquirySchema.safeParse({
      companyName: 'Nordic Roasters',
      contactName: 'Anna Lind',
      email: 'anna@nordic.example',
      country: 'Sweden',
      topic: 'sourcing',
      message: 'We would like to discuss washed Ethiopian Arabica options.',
      idempotencyKey: crypto.randomUUID(),
    });
    assert.equal(validContact.success, true);

    const badSample = sampleRequestSchema.safeParse({
      companyName: 'A',
      contactName: 'B',
      email: 'not-an-email',
      country: 'DE',
      businessType: 'roastery',
      selectedProfiles: [],
      message: 'short',
      idempotencyKey: 'short',
    });
    assert.equal(badSample.success, false);

    const validQuote = bulkQuoteSchema.safeParse({
      companyName: 'Hamburg Coffee GmbH',
      contactName: 'Jonas Weber',
      email: 'jonas@hamburg.example',
      country: 'Germany / Hamburg',
      coffeeProfile: 'yirgacheffe-washed-style',
      processPreference: 'washed',
      volumeRange: '1-fcl',
      incoterm: 'FOB Djibouti',
      packaging: '60kg-jute-liner',
      message: 'Seeking quotation details for upcoming Q2 shipment window.',
      idempotencyKey: crypto.randomUUID(),
    });
    assert.equal(validQuote.success, true);
  });
});

describe('Express API security, auth guards & honest 503 behavior (no DATABASE_URL)', () => {
  let srv: { baseUrl: string; close: () => Promise<void> };
  const originalDbUrl = process.env.DATABASE_URL;

  before(async () => {
    delete process.env.DATABASE_URL;
    srv = await startEphemeralServer(createTestConfig());
  });

  after(async () => {
    if (originalDbUrl !== undefined) {
      process.env.DATABASE_URL = originalDbUrl;
    }
    await srv.close();
  });

  it('returns sanitized /api/health without runtime secrets and sets security headers', async () => {
    const res = await fetch(`${srv.baseUrl}/api/health`);
    assert.equal(res.status, 200);
    assert.equal(res.headers.get('x-content-type-options'), 'nosniff');
    assert.equal(res.headers.get('x-powered-by'), null);
    assert.equal(res.headers.get('x-frame-options'), null);
    const body = await res.json();
    assert.equal(body.status, 'ok');
    assert.equal(body.phase, 3);
    assert.equal('DATABASE_URL' in body, false);
    assert.equal('env' in body, false);
  });

  it('honestly reports database disconnected on /api/status', async () => {
    const res = await fetch(`${srv.baseUrl}/api/status`);
    assert.equal(res.status, 200);
    const body = await res.json();
    assert.equal(body.database.configured, false);
    assert.equal(body.database.connected, false);
    assert.equal(body.inquiries.persistenceReady, false);
    assert.equal(body.auth.publicRegistration, false);
  });

  it('disables public admin registration', async () => {
    const res = await fetch(`${srv.baseUrl}/api/v1/admin/auth/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Requested-With': 'XMLHttpRequest',
      },
      body: JSON.stringify({ email: 'hacker@evil.test', password: 'Strong!Password123' }),
    });
    assert.equal(res.status, 403);
  });

  it('blocks state-changing requests without same-origin Origin or X-Requested-With (CSRF)', async () => {
    const res = await fetch(`${srv.baseUrl}/api/v1/inquiries/contact`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Origin: 'https://malicious.example',
      },
      body: JSON.stringify({}),
    });
    assert.equal(res.status, 403);
  });

  it('rejects unauthenticated requests to every protected admin API endpoint', async () => {
    const protectedEndpoints = [
      '/api/v1/admin/auth/me',
      '/api/v1/admin/dashboard/summary',
      '/api/v1/admin/content/overview',
      '/api/v1/admin/coffee/overview',
      '/api/v1/admin/inquiries',
      '/api/v1/admin/users',
      '/api/v1/admin/security/settings',
      '/api/v1/admin/audit-logs',
    ];
    for (const endpoint of protectedEndpoints) {
      const res = await fetch(`${srv.baseUrl}${endpoint}`);
      assert.equal(res.status, 401, `${endpoint} must return 401 when unauthenticated`);
    }
  });

  it('rejects invalid contact submission with 400 and fieldErrors', async () => {
    const res = await fetch(`${srv.baseUrl}/api/v1/inquiries/contact`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Requested-With': 'XMLHttpRequest',
      },
      body: JSON.stringify({
        companyName: 'X',
        contactName: 'Y',
        email: 'bad-email',
        topic: 'general',
        message: 'short',
        idempotencyKey: 'bad',
      }),
    });
    assert.equal(res.status, 400);
    const body = await res.json();
    assert.equal(body.error.code, 'VALIDATION_ERROR');
    assert.ok(body.error.fieldErrors.email);
  });

  it('rejects honeypot spam submissions with 400', async () => {
    const res = await fetch(`${srv.baseUrl}/api/v1/inquiries/contact`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Requested-With': 'XMLHttpRequest',
      },
      body: JSON.stringify({
        companyName: 'Bot Corp',
        contactName: 'Spam Bot',
        email: 'bot@spam.example',
        topic: 'general',
        message: 'This looks like a valid message but trips the honeypot.',
        idempotencyKey: crypto.randomUUID(),
        website: 'https://spam-link.example',
      }),
    });
    assert.equal(res.status, 400);
  });

  it('returns honest 503 when submitting valid inquiry without DATABASE_URL', async () => {
    const res = await fetch(`${srv.baseUrl}/api/v1/inquiries/contact`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Requested-With': 'XMLHttpRequest',
      },
      body: JSON.stringify({
        companyName: 'Oslo Coffee Lab',
        contactName: 'Ingrid Solberg',
        email: 'ingrid@oslocoffee.example',
        country: 'Norway',
        topic: 'sourcing',
        message: "Interested in washed Yirgacheffe; test quote ' OR 1=1 --",
        idempotencyKey: crypto.randomUUID(),
      }),
    });
    assert.equal(res.status, 503);
    const body = await res.json();
    assert.equal(body.error.code, 'DATABASE_UNAVAILABLE');
  });

  it('returns honest 503 on admin login when DATABASE_URL is missing', async () => {
    const res = await fetch(`${srv.baseUrl}/api/v1/admin/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Requested-With': 'XMLHttpRequest',
      },
      body: JSON.stringify({
        email: 'admin@example.com',
        password: 'Test!Password123',
      }),
    });
    assert.equal(res.status, 503);
  });

  it('returns 404 for /design-preview when running in production mode', async () => {
    const prodSrv = await startEphemeralServer(
      createTestConfig({ nodeEnv: 'production', isProduction: true, designPreviewEnabled: false })
    );
    try {
      const res = await fetch(`${prodSrv.baseUrl}/design-preview`);
      assert.equal(res.status, 404);
    } finally {
      await prodSrv.close();
    }
  });
});
