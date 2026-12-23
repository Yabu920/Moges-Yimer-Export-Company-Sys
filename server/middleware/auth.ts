import type { Request, Response, NextFunction, CookieOptions } from 'express';
import type { ServerConfig } from '../config/env.ts';
import { getPrismaClient, DatabaseUnavailableError } from '../db/client.ts';
import { sha256Hex } from '../lib/tokens.ts';
import type { SafeAdminUserPayload } from '../types/api.ts';

export interface AuthenticatedAdminContext {
  sessionId: string;
  sessionFamilyId: string;
  tokenHash: string;
  user: SafeAdminUserPayload;
  permissions: Set<string>;
}

declare global {
  namespace Express {
    interface Request {
      adminAuth?: AuthenticatedAdminContext;
    }
  }
}

function isHttpsRequest(req: Request, config: ServerConfig): boolean {
  if (config.isProduction) {
    return true;
  }
  const forwardedProto = req.headers['x-forwarded-proto'];
  if (typeof forwardedProto === 'string' && forwardedProto.split(',')[0].trim() === 'https') {
    return true;
  }
  return req.secure;
}

export function buildSessionCookieOptions(
  req: Request,
  config: ServerConfig,
  maxAgeMs: number
): CookieOptions & { partitioned?: boolean } {
  const secure = isHttpsRequest(req, config);
  if (secure) {
    return {
      httpOnly: true,
      secure: true,
      sameSite: 'none',
      partitioned: true,
      path: '/',
      maxAge: maxAgeMs,
    };
  }
  return {
    httpOnly: true,
    secure: false,
    sameSite: 'lax',
    path: '/',
    maxAge: maxAgeMs,
  };
}

export function setSessionCookie(
  req: Request,
  res: Response,
  config: ServerConfig,
  rawToken: string,
  maxAgeMs: number
): void {
  res.cookie(config.sessionCookieName, rawToken, buildSessionCookieOptions(req, config, maxAgeMs));
}

export function clearSessionCookie(req: Request, res: Response, config: ServerConfig): void {
  const opts = buildSessionCookieOptions(req, config, 0);
  res.clearCookie(config.sessionCookieName, {
    httpOnly: opts.httpOnly,
    secure: opts.secure,
    sameSite: opts.sameSite,
    partitioned: opts.partitioned,
    path: '/',
  });
}

export function readSessionTokenFromRequest(req: Request, config: ServerConfig): string | null {
  const cookies = req.cookies as Record<string, unknown> | undefined;
  const cookieToken = cookies?.[config.sessionCookieName];
  if (typeof cookieToken === 'string' && cookieToken.length >= 20) {
    return cookieToken;
  }
  return null;
}

export function createRequireAdminAuth(config: ServerConfig) {
  return async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    const rawToken = readSessionTokenFromRequest(req, config);
    if (!rawToken) {
      res.status(401).json({
        error: {
          code: 'UNAUTHENTICATED',
          message: 'Authentication required.',
        },
      });
      return;
    }

    try {
      const prisma = getPrismaClient();
      const tokenHash = sha256Hex(rawToken);
      const now = new Date();

      const session = await prisma.adminSession.findUnique({
        where: { tokenHash },
        include: {
          user: {
            include: {
              role: {
                include: {
                  permissions: {
                    include: { permission: true },
                  },
                },
              },
            },
          },
        },
      });

      if (!session || session.revokedAt !== null || session.expiresAt <= now || !session.user.isActive) {
        clearSessionCookie(req, res, config);
        res.status(401).json({
          error: {
            code: 'SESSION_INVALID',
            message: 'Your session has expired or is no longer valid. Please sign in again.',
          },
        });
        return;
      }

      const permissionKeys = session.user.role.permissions.map((rp) => rp.permission.key);

      // Update lastSeenAt opportunistically (non-blocking)
      void prisma.adminSession
        .update({
          where: { id: session.id },
          data: { lastSeenAt: now },
        })
        .catch(() => {});

      req.adminAuth = {
        sessionId: session.id,
        sessionFamilyId: session.familyId,
        tokenHash,
        permissions: new Set(permissionKeys),
        user: {
          id: session.user.id,
          email: session.user.email,
          fullName: session.user.fullName,
          role: {
            key: session.user.role.key,
            name: session.user.role.name,
          },
          permissions: permissionKeys,
          mustChangePassword: session.user.mustChangePassword,
          lastLoginAt: session.user.lastLoginAt ? session.user.lastLoginAt.toISOString() : null,
        },
      };

      next();
    } catch (err) {
      if (err instanceof DatabaseUnavailableError) {
        res.status(503).json({
          error: {
            code: 'DATABASE_UNAVAILABLE',
            message: 'Authentication service is temporarily unavailable because the database is not connected.',
          },
        });
        return;
      }
      next(err);
    }
  };
}
