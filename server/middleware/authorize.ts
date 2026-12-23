import type { Request, Response, NextFunction } from 'express';
import { hasPermission, type PermissionKey, type RoleKey } from '../lib/permissions.ts';

export function requireRole(...allowedRoles: RoleKey[]) {
  return (req: Request, res: Response, next: NextFunction): void => {
    if (!req.adminAuth) {
      res.status(401).json({
        error: {
          code: 'UNAUTHENTICATED',
          message: 'Authentication required.',
        },
      });
      return;
    }
    const roleKey = req.adminAuth.user.role.key as RoleKey;
    if (!allowedRoles.includes(roleKey)) {
      res.status(403).json({
        error: {
          code: 'FORBIDDEN',
          message: 'You do not have permission to access this resource.',
        },
      });
      return;
    }
    next();
  };
}

export function requirePermission(...requiredPermissions: PermissionKey[]) {
  return (req: Request, res: Response, next: NextFunction): void => {
    if (!req.adminAuth) {
      res.status(401).json({
        error: {
          code: 'UNAUTHENTICATED',
          message: 'Authentication required.',
        },
      });
      return;
    }
    const missing = requiredPermissions.find((perm) => !hasPermission(req.adminAuth!.permissions, perm));
    if (missing) {
      res.status(403).json({
        error: {
          code: 'FORBIDDEN',
          message: 'Insufficient permissions for this action.',
        },
      });
      return;
    }
    next();
  };
}
