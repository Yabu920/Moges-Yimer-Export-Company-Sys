import type { Request, Response, NextFunction } from 'express';
import { hashIpAddress } from '../lib/tokens.ts';

interface RateLimitBucket {
  timestamps: number[];
}

export interface RateLimitOptions {
  windowMs: number;
  maxRequests: number;
  keyPrefix: string;
  message?: string;
}

// Ephemeral sliding-window request throttler (NOT data persistence).
// In multi-instance production deployments, pair with Redis or edge WAF rate limiting.
export function createRateLimiter(options: RateLimitOptions) {
  const buckets = new Map<string, RateLimitBucket>();

  // Periodic cleanup to keep memory bounded.
  const cleanupInterval = setInterval(() => {
    const cutoff = Date.now() - options.windowMs;
    for (const [key, bucket] of buckets.entries()) {
      const fresh = bucket.timestamps.filter((ts) => ts > cutoff);
      if (fresh.length === 0) {
        buckets.delete(key);
      } else {
        bucket.timestamps = fresh;
      }
    }
  }, Math.max(options.windowMs, 60_000));
  cleanupInterval.unref();

  return (req: Request, res: Response, next: NextFunction): void => {
    const ipKey = hashIpAddress(req.ip) ?? 'unknown';
    const key = `${options.keyPrefix}:${ipKey}`;
    const now = Date.now();
    const cutoff = now - options.windowMs;

    const existing = buckets.get(key);
    const recent = existing ? existing.timestamps.filter((ts) => ts > cutoff) : [];

    if (recent.length >= options.maxRequests) {
      const retryAfterSec = Math.max(1, Math.ceil((recent[0] + options.windowMs - now) / 1000));
      res.setHeader('Retry-After', String(retryAfterSec));
      res.status(429).json({
        error: {
          code: 'RATE_LIMITED',
          message: options.message || 'Too many requests. Please wait before trying again.',
          retryAfterSeconds: retryAfterSec,
        },
      });
      return;
    }

    recent.push(now);
    buckets.set(key, { timestamps: recent });
    next();
  };
}
