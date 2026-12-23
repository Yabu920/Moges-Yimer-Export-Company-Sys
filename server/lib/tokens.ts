import crypto from 'crypto';

export function generateOpaqueToken(bytes = 32): string {
  return crypto.randomBytes(bytes).toString('base64url');
}

export function sha256Hex(value: string): string {
  return crypto.createHash('sha256').update(value, 'utf8').digest('hex');
}

const EPHEMERAL_HMAC_KEY = crypto.randomBytes(32).toString('hex');

export function hashIpAddress(ip: string | undefined): string | null {
  if (!ip || ip.trim().length === 0) {
    return null;
  }
  const salt = process.env.SESSION_SECRET || EPHEMERAL_HMAC_KEY;
  return crypto.createHmac('sha256', salt).update(ip.trim(), 'utf8').digest('hex').slice(0, 32);
}

export function generateFamilyId(): string {
  return crypto.randomUUID();
}
