// Strict server-side input sanitization helpers.
// Note: SQL injection is prevented via Prisma parameterized queries;
// XSS is prevented via React escaping. These helpers strip control characters
// and normalize whitespace before persisting user-submitted text.

const CONTROL_CHARS_SINGLE_LINE = /[\u0000-\u001F\u007F]/g;
const CONTROL_CHARS_MULTI_LINE = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;

export function sanitizeSingleLine(value: string): string {
  return value.replace(CONTROL_CHARS_SINGLE_LINE, ' ').replace(/\s+/g, ' ').trim();
}

export function sanitizeMultiLine(value: string): string {
  return value
    .replace(/\r\n/g, '\n')
    .replace(/\r/g, '\n')
    .replace(CONTROL_CHARS_MULTI_LINE, '')
    .trim();
}

export function sanitizeOptionalSingleLine(value: string | undefined | null): string | null {
  if (typeof value !== 'string') {
    return null;
  }
  const cleaned = sanitizeSingleLine(value);
  return cleaned.length > 0 ? cleaned : null;
}

export function normalizeEmail(value: string): string {
  return sanitizeSingleLine(value).toLowerCase();
}
