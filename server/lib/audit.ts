import type { Prisma, PrismaClient } from '@prisma/client';
import { hashIpAddress } from './tokens.ts';

export interface AuditEntryInput {
  actorId?: string | null;
  action: string;
  resourceType: string;
  resourceId?: string | null;
  summary: string;
  metadata?: Record<string, string | number | boolean | null>;
  ip?: string;
  userAgent?: string;
}

export async function writeAuditLog(
  client: PrismaClient | Prisma.TransactionClient,
  entry: AuditEntryInput
): Promise<void> {
  try {
    await client.auditLog.create({
      data: {
        actorId: entry.actorId ?? null,
        action: entry.action,
        resourceType: entry.resourceType,
        resourceId: entry.resourceId ?? null,
        summary: entry.summary.slice(0, 500),
        metadataJson: entry.metadata ?? undefined,
        ipAddressHash: hashIpAddress(entry.ip),
        userAgent: entry.userAgent ? entry.userAgent.slice(0, 255) : null,
      },
    });
  } catch (err) {
    // Do not leak sensitive details; log action name only.
    console.error('[audit] Failed to write audit log for action:', entry.action, err instanceof Error ? err.name : 'unknown');
  }
}
