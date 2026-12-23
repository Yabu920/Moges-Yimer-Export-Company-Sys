export interface ServerConfig {
  port: number;
  host: string;
  nodeEnv: string;
  isProduction: boolean;
  databaseUrlConfigured: boolean;
  sessionCookieName: string;
  sessionTtlHours: number;
  loginMaxFailedAttempts: number;
  loginLockoutMinutes: number;
  designPreviewEnabled: boolean;
  allowedOrigins: string[];
}

function parsePositiveInt(raw: string | undefined, fallback: number, min = 1, max = 10000): number {
  const num = Number(raw);
  if (!Number.isFinite(num) || !Number.isInteger(num) || num < min || num > max) {
    return fallback;
  }
  return num;
}

export function loadServerConfig(): ServerConfig {
  const port = parsePositiveInt(process.env.PORT, 3000, 1, 65535);
  const nodeEnv = process.env.NODE_ENV || 'development';
  const isProduction = nodeEnv === 'production';
  const rawAllowedOrigins = process.env.ALLOWED_ORIGINS || '';
  const allowedOrigins = rawAllowedOrigins
    .split(',')
    .map((origin) => origin.trim())
    .filter((origin) => origin.length > 0);

  return {
    port,
    host: '0.0.0.0',
    nodeEnv,
    isProduction,
    databaseUrlConfigured: Boolean(process.env.DATABASE_URL && process.env.DATABASE_URL.trim().length > 0),
    sessionCookieName: isProduction ? '__Host-myb_session' : 'myb_session',
    sessionTtlHours: parsePositiveInt(process.env.SESSION_TTL_HOURS, 8, 1, 168),
    loginMaxFailedAttempts: parsePositiveInt(process.env.LOGIN_MAX_FAILED_ATTEMPTS, 5, 3, 20),
    loginLockoutMinutes: parsePositiveInt(process.env.LOGIN_LOCKOUT_MINUTES, 15, 1, 240),
    // Static Stitch design preview strictly disabled in production environments.
    designPreviewEnabled: !isProduction,
    allowedOrigins,
  };
}
