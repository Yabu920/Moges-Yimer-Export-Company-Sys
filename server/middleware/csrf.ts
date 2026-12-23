import type { Request, Response, NextFunction } from 'express';
import type { ServerConfig } from '../config/env.ts';

const SAFE_METHODS = new Set(['GET', 'HEAD', 'OPTIONS']);

function extractExpectedHost(req: Request): string | null {
  const forwarded = req.headers['x-forwarded-host'];
  if (typeof forwarded === 'string' && forwarded.trim().length > 0) {
    return forwarded.split(',')[0].trim().toLowerCase();
  }
  const host = req.headers.host;
  if (typeof host === 'string' && host.trim().length > 0) {
    return host.trim().toLowerCase();
  }
  return null;
}

// Verifies same-origin Origin/Referer or custom X-Requested-With header on state-changing routes.
// Protects cookie-authenticated endpoints against cross-site request forgery (CSRF).
export function createCsrfProtection(config: ServerConfig) {
  return (req: Request, res: Response, next: NextFunction): void => {
    if (SAFE_METHODS.has(req.method)) {
      next();
      return;
    }

    const originHeader = req.headers.origin;
    const expectedHost = extractExpectedHost(req);
    const requestedWith = req.headers['x-requested-with'];
    const hasCustomHeader =
      typeof requestedWith === 'string' && requestedWith.toLowerCase() === 'xmlhttprequest';

    if (typeof originHeader === 'string' && originHeader.length > 0) {
      try {
        const originUrl = new URL(originHeader);
        const matchesHost = Boolean(expectedHost && originUrl.host.toLowerCase() === expectedHost);
        const inAllowlist = config.allowedOrigins.includes(originHeader);
        if (!matchesHost && !inAllowlist) {
          res.status(403).json({
            error: {
              code: 'CSRF_ORIGIN_MISMATCH',
              message: 'Cross-site request blocked.',
            },
          });
          return;
        }
        next();
        return;
      } catch {
        res.status(403).json({
          error: {
            code: 'CSRF_INVALID_ORIGIN',
            message: 'Invalid request origin.',
          },
        });
        return;
      }
    }

    // No Origin header: allow only when explicit custom X-Requested-With header is present
    // (blocks plain HTML form cross-site submissions; allows intentional API clients/tests).
    if (hasCustomHeader) {
      next();
      return;
    }

    res.status(403).json({
      error: {
        code: 'CSRF_CHECK_FAILED',
        message: 'Missing same-origin verification header.',
      },
    });
  };
}
