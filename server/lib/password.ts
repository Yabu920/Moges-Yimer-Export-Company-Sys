import crypto from 'crypto';

// Uses Node's built-in crypto.scrypt with per-user random salt and timing-safe comparison.
// Stored format: scrypt$<N>$<r>$<p>$<saltBase64url>$<derivedKeyBase64url>

const SCRYPT_N = 16384;
const SCRYPT_R = 8;
const SCRYPT_P = 1;
const KEY_LENGTH = 64;
const SALT_LENGTH = 16;

function scryptAsync(
  password: string,
  salt: Buffer,
  keyLen: number,
  options: crypto.ScryptOptions
): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    crypto.scrypt(password, salt, keyLen, options, (err, derivedKey) => {
      if (err) {
        reject(err);
        return;
      }
      resolve(derivedKey);
    });
  });
}

export async function hashPassword(password: string): Promise<string> {
  const salt = crypto.randomBytes(SALT_LENGTH);
  const derived = await scryptAsync(password, salt, KEY_LENGTH, {
    N: SCRYPT_N,
    r: SCRYPT_R,
    p: SCRYPT_P,
    maxmem: 64 * 1024 * 1024,
  });
  return `scrypt$${SCRYPT_N}$${SCRYPT_R}$${SCRYPT_P}$${salt.toString('base64url')}$${derived.toString('base64url')}`;
}

export async function verifyPassword(password: string, storedHash: string): Promise<boolean> {
  if (typeof password !== 'string' || typeof storedHash !== 'string') {
    return false;
  }
  const parts = storedHash.split('$');
  if (parts.length !== 6 || parts[0] !== 'scrypt') {
    return false;
  }
  const n = Number(parts[1]);
  const r = Number(parts[2]);
  const p = Number(parts[3]);
  if (!Number.isInteger(n) || !Number.isInteger(r) || !Number.isInteger(p) || n < 1024 || r < 1 || p < 1) {
    return false;
  }
  const salt = Buffer.from(parts[4], 'base64url');
  const expectedKey = Buffer.from(parts[5], 'base64url');
  if (salt.length < 8 || expectedKey.length < 16) {
    return false;
  }

  try {
    const actualKey = await scryptAsync(password, salt, expectedKey.length, {
      N: n,
      r,
      p,
      maxmem: 64 * 1024 * 1024,
    });
    if (actualKey.length !== expectedKey.length) {
      return false;
    }
    return crypto.timingSafeEqual(actualKey, expectedKey);
  } catch {
    return false;
  }
}

// Constant-time dummy hash check to dampen timing side-channels when email is not found.
let dummyHashPromise: Promise<string> | null = null;
export async function performDummyPasswordCheck(password: string): Promise<void> {
  if (!dummyHashPromise) {
    dummyHashPromise = hashPassword(crypto.randomBytes(24).toString('base64url'));
  }
  const dummy = await dummyHashPromise;
  await verifyPassword(password, dummy);
}

export interface PasswordStrengthResult {
  valid: boolean;
  reasons: string[];
}

export function validatePasswordStrength(password: string): PasswordStrengthResult {
  const reasons: string[] = [];
  if (password.length < 12) {
    reasons.push('Must be at least 12 characters long.');
  }
  if (password.length > 128) {
    reasons.push('Must be 128 characters or fewer.');
  }
  if (!/[a-z]/.test(password)) {
    reasons.push('Must include at least one lowercase letter.');
  }
  if (!/[A-Z]/.test(password)) {
    reasons.push('Must include at least one uppercase letter.');
  }
  if (!/[0-9]/.test(password)) {
    reasons.push('Must include at least one number.');
  }
  if (!/[^A-Za-z0-9]/.test(password)) {
    reasons.push('Must include at least one special character.');
  }
  return {
    valid: reasons.length === 0,
    reasons,
  };
}
