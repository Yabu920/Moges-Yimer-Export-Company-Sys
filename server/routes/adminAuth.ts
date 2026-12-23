import { Router } from 'express';
import type { ServerConfig } from '../config/env.ts';
import { getPrismaClient } from '../db/client.ts';
import { createRateLimiter } from '../middleware/rateLimit.ts';
import {
  clearSessionCookie,
  createRequireAdminAuth,
  readSessionTokenFromRequest,
  setSessionCookie,
} from '../middleware/auth.ts';
import { adminLoginSchema, changePasswordSchema } from '../validation/inquiry.ts';
import {
  hashPassword,
  performDummyPasswordCheck,
  validatePasswordStrength,
  verifyPassword,
} from '../lib/password.ts';
import {
  generateFamilyId,
  generateOpaqueToken,
  hashIpAddress,
  sha256Hex,
} from '../lib/tokens.ts';
import { normalizeEmail } from '../lib/sanitize.ts';
import { writeAuditLog } from '../lib/audit.ts';
import type { SafeAdminUserPayload } from '../types/api.ts';

const GENERIC_INVALID_CREDENTIALS_MSG = 'Invalid email or password.';

export function createAdminAuthRouter(config: ServerConfig): Router {
  const router = Router();
  const requireAuth = createRequireAdminAuth(config);

  const loginRateLimiter = createRateLimiter({
    windowMs: 15 * 60 * 1000,
    maxRequests: 10,
    keyPrefix: 'admin-login',
    message: 'Too many sign-in attempts. Please wait 15 minutes and try again.',
  });

  const passwordChangeLimiter = createRateLimiter({
    windowMs: 15 * 60 * 1000,
    maxRequests: 6,
    keyPrefix: 'admin-pw-change',
    message: 'Too many password change attempts. Please try again later.',
  });

  // Explicitly NO public administrator registration endpoint.
  router.all('/register', (_req, res) => {
    res.status(403).json({
      error: {
        code: 'REGISTRATION_DISABLED',
        message: 'Public administrator registration is disabled.',
      },
    });
  });

  router.post('/login', loginRateLimiter, async (req, res, next) => {
    try {
      const parsed = adminLoginSchema.parse(req.body);
      const email = normalizeEmail(parsed.email);
      const prisma = getPrismaClient();
      const now = new Date();

      const user = await prisma.adminUser.findUnique({
        where: { email },
        include: {
          role: {
            include: {
              permissions: {
                include: { permission: true },
              },
            },
          },
        },
      });

      if (!user || !user.isActive) {
        await performDummyPasswordCheck(parsed.password);
        await writeAuditLog(prisma, {
          action: 'AUTH_LOGIN_FAILED',
          resourceType: 'AdminUser',
          summary: 'Failed login attempt (unknown or inactive account).',
          ip: req.ip,
          userAgent: req.get('user-agent'),
        });
        res.status(401).json({
          error: {
            code: 'INVALID_CREDENTIALS',
            message: GENERIC_INVALID_CREDENTIALS_MSG,
          },
        });
        return;
      }

      if (user.lockedUntil && user.lockedUntil > now) {
        res.status(423).json({
          error: {
            code: 'ACCOUNT_LOCKED',
            message: 'Account is temporarily locked due to repeated failed sign-in attempts.',
          },
        });
        return;
      }

      const validPassword = await verifyPassword(parsed.password, user.passwordHash);
      if (!validPassword) {
        const nextAttempts = user.failedLoginAttempts + 1;
        const shouldLock = nextAttempts >= config.loginMaxFailedAttempts;
        await prisma.adminUser.update({
          where: { id: user.id },
          data: {
            failedLoginAttempts: shouldLock ? 0 : nextAttempts,
            lockedUntil: shouldLock
              ? new Date(now.getTime() + config.loginLockoutMinutes * 60 * 1000)
              : null,
          },
        });
        await writeAuditLog(prisma, {
          actorId: user.id,
          action: shouldLock ? 'AUTH_ACCOUNT_LOCKED' : 'AUTH_LOGIN_FAILED',
          resourceType: 'AdminUser',
          resourceId: user.id,
          summary: shouldLock
            ? 'Account temporarily locked after consecutive failed sign-in attempts.'
            : 'Failed login attempt (invalid password).',
          ip: req.ip,
          userAgent: req.get('user-agent'),
        });
        res.status(401).json({
          error: {
            code: 'INVALID_CREDENTIALS',
            message: GENERIC_INVALID_CREDENTIALS_MSG,
          },
        });
        return;
      }

      // Rotate away any stale cookie token presented during login
      const previousToken = readSessionTokenFromRequest(req, config);
      const rawSessionToken = generateOpaqueToken(32);
      const tokenHash = sha256Hex(rawSessionToken);
      const maxAgeMs = config.sessionTtlHours * 60 * 60 * 1000;
      const expiresAt = new Date(now.getTime() + maxAgeMs);
      const familyId = generateFamilyId();

      await prisma.$transaction(async (tx) => {
        if (previousToken) {
          await tx.adminSession.updateMany({
            where: { tokenHash: sha256Hex(previousToken), revokedAt: null },
            data: { revokedAt: now, revokedReason: 'ROTATED_ON_LOGIN' },
          });
        }

        await tx.adminSession.create({
          data: {
            userId: user.id,
            tokenHash,
            familyId,
            expiresAt,
            ipAddressHash: hashIpAddress(req.ip),
            userAgent: req.get('user-agent')?.slice(0, 255) ?? null,
          },
        });

        await tx.adminUser.update({
          where: { id: user.id },
          data: {
            lastLoginAt: now,
            failedLoginAttempts: 0,
            lockedUntil: null,
          },
        });

        await writeAuditLog(tx, {
          actorId: user.id,
          action: 'AUTH_LOGIN_SUCCESS',
          resourceType: 'AdminUser',
          resourceId: user.id,
          summary: 'Administrator signed in.',
          ip: req.ip,
          userAgent: req.get('user-agent'),
        });
      });

      setSessionCookie(req, res, config, rawSessionToken, maxAgeMs);

      const safeUser: SafeAdminUserPayload = {
        id: user.id,
        email: user.email,
        fullName: user.fullName,
        role: {
          key: user.role.key,
          name: user.role.name,
        },
        permissions: user.role.permissions.map((rp) => rp.permission.key),
        mustChangePassword: user.mustChangePassword,
        lastLoginAt: now.toISOString(),
      };

      res.json({ user: safeUser });
    } catch (err) {
      next(err);
    }
  });

  router.post('/logout', async (req, res, next) => {
    try {
      const rawToken = readSessionTokenFromRequest(req, config);
      if (rawToken) {
        const prisma = getPrismaClient();
        const tokenHash = sha256Hex(rawToken);
        const now = new Date();
        const session = await prisma.adminSession.findUnique({
          where: { tokenHash },
          select: { id: true, userId: true, revokedAt: true },
        });
        if (session && !session.revokedAt) {
          await prisma.$transaction(async (tx) => {
            await tx.adminSession.update({
              where: { id: session.id },
              data: { revokedAt: now, revokedReason: 'USER_LOGOUT' },
            });
            await writeAuditLog(tx, {
              actorId: session.userId,
              action: 'AUTH_LOGOUT',
              resourceType: 'AdminSession',
              resourceId: session.id,
              summary: 'Administrator signed out and session was revoked.',
              ip: req.ip,
              userAgent: req.get('user-agent'),
            });
          });
        }
      }
      clearSessionCookie(req, res, config);
      res.json({ success: true });
    } catch (err) {
      clearSessionCookie(req, res, config);
      next(err);
    }
  });

  router.get('/me', requireAuth, (req, res) => {
    res.json({ user: req.adminAuth!.user });
  });

  router.post('/change-password', requireAuth, passwordChangeLimiter, async (req, res, next) => {
    try {
      const parsed = changePasswordSchema.parse(req.body);
      const strength = validatePasswordStrength(parsed.newPassword);
      if (!strength.valid) {
        res.status(400).json({
          error: {
            code: 'WEAK_PASSWORD',
            message: 'New password does not meet security requirements.',
            fieldErrors: { newPassword: strength.reasons.join(' ') },
          },
        });
        return;
      }

      if (parsed.currentPassword === parsed.newPassword) {
        res.status(400).json({
          error: {
            code: 'PASSWORD_UNCHANGED',
            message: 'New password must be different from your current password.',
            fieldErrors: { newPassword: 'Choose a password different from your current password.' },
          },
        });
        return;
      }

      const prisma = getPrismaClient();
      const userId = req.adminAuth!.user.id;
      const user = await prisma.adminUser.findUnique({
        where: { id: userId },
        select: { id: true, passwordHash: true },
      });

      if (!user) {
        res.status(401).json({ error: { code: 'UNAUTHENTICATED', message: 'Authentication required.' } });
        return;
      }

      const matches = await verifyPassword(parsed.currentPassword, user.passwordHash);
      if (!matches) {
        await writeAuditLog(prisma, {
          actorId: userId,
          action: 'AUTH_PASSWORD_CHANGE_FAILED',
          resourceType: 'AdminUser',
          resourceId: userId,
          summary: 'Password change rejected due to incorrect current password.',
          ip: req.ip,
          userAgent: req.get('user-agent'),
        });
        res.status(400).json({
          error: {
            code: 'INVALID_CURRENT_PASSWORD',
            message: 'Current password is incorrect.',
            fieldErrors: { currentPassword: 'Current password is incorrect.' },
          },
        });
        return;
      }

      const newHash = await hashPassword(parsed.newPassword);
      const now = new Date();
      const newRawToken = generateOpaqueToken(32);
      const newTokenHash = sha256Hex(newRawToken);
      const maxAgeMs = config.sessionTtlHours * 60 * 60 * 1000;
      const newExpiresAt = new Date(now.getTime() + maxAgeMs);

      await prisma.$transaction(async (tx) => {
        await tx.adminUser.update({
          where: { id: userId },
          data: {
            passwordHash: newHash,
            passwordChangedAt: now,
            mustChangePassword: false,
          },
        });

        // Revoke all existing sessions for this admin and rotate current session
        await tx.adminSession.updateMany({
          where: { userId, revokedAt: null },
          data: { revokedAt: now, revokedReason: 'PASSWORD_CHANGED' },
        });

        await tx.adminSession.create({
          data: {
            userId,
            tokenHash: newTokenHash,
            familyId: req.adminAuth!.sessionFamilyId,
            expiresAt: newExpiresAt,
            ipAddressHash: hashIpAddress(req.ip),
            userAgent: req.get('user-agent')?.slice(0, 255) ?? null,
          },
        });

        await writeAuditLog(tx, {
          actorId: userId,
          action: 'AUTH_PASSWORD_CHANGED',
          resourceType: 'AdminUser',
          resourceId: userId,
          summary: 'Administrator password changed and prior sessions revoked.',
          ip: req.ip,
          userAgent: req.get('user-agent'),
        });
      });

      setSessionCookie(req, res, config, newRawToken, maxAgeMs);
      res.json({ success: true, message: 'Password updated and other active sessions revoked.' });
    } catch (err) {
      next(err);
    }
  });

  return router;
}
