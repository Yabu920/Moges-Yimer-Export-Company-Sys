// Extensible Role-Based Access Control (RBAC) permission definitions.
// Backend routes MUST verify these permissions directly — never rely on UI hiding alone.

export const PERMISSIONS = {
  DASHBOARD_READ: 'dashboard:read',
  CONTENT_READ: 'content:read',
  CONTENT_WRITE: 'content:write',
  COFFEE_READ: 'coffee:read',
  COFFEE_WRITE: 'coffee:write',
  MEDIA_READ: 'media:read',
  MEDIA_WRITE: 'media:write',
  INQUIRIES_READ: 'inquiries:read',
  INQUIRIES_MANAGE: 'inquiries:manage',
  USERS_READ: 'users:read',
  USERS_MANAGE: 'users:manage',
  SECURITY_MANAGE: 'security:manage',
  SETTINGS_MANAGE: 'settings:manage',
  AUDIT_READ: 'audit:read',
} as const;

export type PermissionKey = (typeof PERMISSIONS)[keyof typeof PERMISSIONS];

export const ROLE_KEYS = {
  SUPER_ADMIN: 'SUPER_ADMIN',
  CONTENT_MANAGER: 'CONTENT_MANAGER',
} as const;

export type RoleKey = (typeof ROLE_KEYS)[keyof typeof ROLE_KEYS];

export interface PermissionMeta {
  key: PermissionKey;
  module: string;
  description: string;
}

export const PERMISSION_CATALOG: PermissionMeta[] = [
  { key: PERMISSIONS.DASHBOARD_READ, module: 'overview', description: 'View authenticated admin overview dashboard.' },
  { key: PERMISSIONS.CONTENT_READ, module: 'website', description: 'View website pages, sections, translations, journal, and FAQs.' },
  { key: PERMISSIONS.CONTENT_WRITE, module: 'website', description: 'Create and edit website pages, journal articles, and FAQs.' },
  { key: PERMISSIONS.COFFEE_READ, module: 'coffee', description: 'View coffee categories, origins, farms, products, and lots.' },
  { key: PERMISSIONS.COFFEE_WRITE, module: 'coffee', description: 'Create and edit coffee catalog items, origins, and lots.' },
  { key: PERMISSIONS.MEDIA_READ, module: 'media', description: 'Browse media asset library.' },
  { key: PERMISSIONS.MEDIA_WRITE, module: 'media', description: 'Upload and manage media assets.' },
  { key: PERMISSIONS.INQUIRIES_READ, module: 'buyers', description: 'View sample requests, bulk RFQs, and contact inquiries.' },
  { key: PERMISSIONS.INQUIRIES_MANAGE, module: 'buyers', description: 'Update inquiry statuses, assignments, and internal notes.' },
  { key: PERMISSIONS.USERS_READ, module: 'settings', description: 'View administrator accounts and role assignments.' },
  { key: PERMISSIONS.USERS_MANAGE, module: 'settings', description: 'Create, deactivate, or change roles for administrator accounts.' },
  { key: PERMISSIONS.SECURITY_MANAGE, module: 'settings', description: 'Manage security settings, sessions, and access policy.' },
  { key: PERMISSIONS.SETTINGS_MANAGE, module: 'settings', description: 'Manage global company and website settings.' },
  { key: PERMISSIONS.AUDIT_READ, module: 'settings', description: 'View system and security audit logs.' },
];

export const DEFAULT_ROLE_PERMISSIONS: Record<RoleKey, PermissionKey[]> = {
  SUPER_ADMIN: Object.values(PERMISSIONS),
  CONTENT_MANAGER: [
    PERMISSIONS.DASHBOARD_READ,
    PERMISSIONS.CONTENT_READ,
    PERMISSIONS.CONTENT_WRITE,
    PERMISSIONS.COFFEE_READ,
    PERMISSIONS.COFFEE_WRITE,
    PERMISSIONS.MEDIA_READ,
    PERMISSIONS.MEDIA_WRITE,
  ],
};

export function hasPermission(
  grantedPermissions: ReadonlySet<string> | readonly string[],
  required: PermissionKey
): boolean {
  if (Array.isArray(grantedPermissions)) {
    return grantedPermissions.includes(required);
  }
  return (grantedPermissions as ReadonlySet<string>).has(required);
}
