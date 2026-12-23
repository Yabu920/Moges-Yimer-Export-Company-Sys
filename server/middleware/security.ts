import type { Request, Response, NextFunction } from 'express';
import type { ServerConfig } from '../config/env.ts';

// Hardened HTTP security headers compatible with embedded preview iframes (no X-Frame-Options).
export function createSecurityHeaders(config: ServerConfig) {
  return (req: Request, res: Response, next: NextFunction): void => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('X-XSS-Protection', '0');
    res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
    res.setHeader('Cross-Origin-Resource-Policy', 'same-origin');

    if (config.isProduction) {
      res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
    }

    // Strict same-origin / allowlist CORS — never wildcard "*" with credentials.
    const origin = req.headers.origin;
    if (origin) {
      const forwardedHost = req.headers['x-forwarded-host'];
      const hostHeader = typeof forwardedHost === 'string'
        ? forwardedHost.split(',')[0].trim()
        : req.headers.host;

      let sameHost = false;
      try {
        const parsed = new URL(origin);
        sameHost = Boolean(hostHeader && parsed.host === hostHeader);
      } catch {
        sameHost = false;
      }

      if (sameHost || config.allowedOrigins.includes(origin)) {
        res.setHeader('Access-Control-Allow-Origin', origin);
        res.setHeader('Access-Control-Allow-Credentials', 'true');
        res.setHeader('Vary', 'Origin');
        res.setHeader('Access-Control-Allow-Headers', 'Content-Type, X-Requested-With, Idempotency-Key');
        res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, PATCH, DELETE, OPTIONS');
      }
    }

    if (req.method === 'OPTIONS') {
      res.status(204).end();
      return;
    }

    next();
  };
}
