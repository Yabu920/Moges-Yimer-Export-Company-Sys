import { PrismaClient } from '@prisma/client';

export class DatabaseUnavailableError extends Error {
  readonly code = 'DATABASE_UNAVAILABLE';
  readonly statusCode = 503;

  constructor(message = 'Database service is currently unavailable. Please configure DATABASE_URL and apply migrations.') {
    super(message);
    this.name = 'DatabaseUnavailableError';
  }
}

let prismaInstance: PrismaClient | null = null;
let cachedResolvedUrl: string | null = null;

function stripSurroundingQuotes(raw: string): string {
  const trimmed = raw.trim();
  if (
    (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'"))
  ) {
    return trimmed.slice(1, -1).trim();
  }
  return trimmed;
}

// Safely normalizes Supabase PostgreSQL connection URLs for Prisma compatibility:
// - Strips accidental surrounding quotes/whitespace from secret entry
// - Adds sslmode=require for Supabase hosts when absent
// - Adds pgbouncer=true for Supabase transaction pooler (port 6543) when absent
// Never logs or returns the URL outside the Prisma client constructor.
export function resolveNormalizedDatabaseUrl(rawUrl: string | undefined = process.env.DATABASE_URL): string | null {
  if (!rawUrl) {
    return null;
  }
  const cleaned = stripSurroundingQuotes(rawUrl);
  if (cleaned.length === 0) {
    return null;
  }

  try {
    const parsed = new URL(cleaned);
    const isPostgres = parsed.protocol === 'postgresql:' || parsed.protocol === 'postgres:';
    if (!isPostgres) {
      return cleaned;
    }

    const host = parsed.hostname.toLowerCase();
    const isSupabase = host.endsWith('.supabase.co') || host.endsWith('.supabase.com');
    if (isSupabase && !parsed.searchParams.has('sslmode')) {
      parsed.searchParams.set('sslmode', 'require');
    }
    if (isSupabase && parsed.port === '6543' && !parsed.searchParams.has('pgbouncer')) {
      parsed.searchParams.set('pgbouncer', 'true');
    }
    return parsed.toString();
  } catch {
    // Return cleaned string so Prisma reports the sanitized initialization failure code.
    return cleaned;
  }
}

export function isDatabaseConfigured(): boolean {
  const resolved = resolveNormalizedDatabaseUrl();
  return Boolean(resolved && resolved.length > 0);
}

export function getPrismaClient(): PrismaClient {
  const resolvedUrl = resolveNormalizedDatabaseUrl();
  if (!resolvedUrl) {
    throw new DatabaseUnavailableError(
      'Database connection is not configured. Set DATABASE_URL in the server environment to enable persistence.'
    );
  }
  if (!prismaInstance || cachedResolvedUrl !== resolvedUrl) {
    if (prismaInstance) {
      void prismaInstance.$disconnect().catch(() => {});
    }
    cachedResolvedUrl = resolvedUrl;
    prismaInstance = new PrismaClient({
      datasources: { db: { url: resolvedUrl } },
      log: process.env.NODE_ENV === 'production' ? ['error'] : ['error', 'warn'],
    });
  }
  return prismaInstance;
}

export async function disconnectPrisma(): Promise<void> {
  if (prismaInstance) {
    await prismaInstance.$disconnect();
    prismaInstance = null;
    cachedResolvedUrl = null;
  }
}

export function isPrismaConnectivityError(err: unknown): boolean {
  if (err instanceof DatabaseUnavailableError) {
    return true;
  }
  if (!err || typeof err !== 'object') {
    return false;
  }
  const candidate = err as { code?: string; name?: string };
  if (candidate.name === 'PrismaClientInitializationError') {
    return true;
  }
  return (
    candidate.code === 'P1000' ||
    candidate.code === 'P1001' ||
    candidate.code === 'P1002' ||
    candidate.code === 'P1003' ||
    candidate.code === 'P1012' ||
    candidate.code === 'P1017'
  );
}

function extractSafeErrorCode(err: unknown): string {
  if (!err || typeof err !== 'object') {
    return 'UNKNOWN';
  }
  const candidate = err as { code?: unknown; name?: unknown };
  if (typeof candidate.code === 'string' && /^P\d{4}$/.test(candidate.code)) {
    return candidate.code;
  }
  if (typeof candidate.name === 'string' && /^[A-Za-z]{3,40}$/.test(candidate.name)) {
    return candidate.name;
  }
  return 'UNKNOWN';
}

export interface DatabaseBoundaryStatus {
  provider: 'postgresql';
  orm: 'prisma';
  configured: boolean;
  connected: boolean;
  note: string;
}

// Performs a bounded read-only probe when DATABASE_URL is configured.
// Never exposes credentials, hosts, SQL errors, or stack traces over HTTP.
export async function checkDatabaseStatus(): Promise<DatabaseBoundaryStatus> {
  const configured = isDatabaseConfigured();
  if (!configured) {
    return {
      provider: 'postgresql',
      orm: 'prisma',
      configured: false,
      connected: false,
      note: 'DATABASE_URL is not configured. Persistence and admin login are disabled until a PostgreSQL database is connected.',
    };
  }

  try {
    const prisma = getPrismaClient();
    await prisma.$queryRaw`SELECT 1`;
    return {
      provider: 'postgresql',
      orm: 'prisma',
      configured: true,
      connected: true,
      note: 'PostgreSQL connection verified via Prisma ORM.',
    };
  } catch (err) {
    // Log sanitized code only (no URL, host, password, or message text).
    console.error('[db] Connectivity probe failed with code:', extractSafeErrorCode(err));
    return {
      provider: 'postgresql',
      orm: 'prisma',
      configured: true,
      connected: false,
      note: 'PostgreSQL connection could not be verified. Check DATABASE_URL format, pooler/SSL settings, credentials, and network access.',
    };
  }
}
