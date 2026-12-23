import crypto from 'crypto';

export type InquiryReferencePrefix = 'INQ' | 'SMP' | 'RFQ';

export function generateInquiryReference(prefix: InquiryReferencePrefix, now = new Date()): string {
  const year = String(now.getUTCFullYear());
  const month = String(now.getUTCMonth() + 1).padStart(2, '0');
  const day = String(now.getUTCDate()).padStart(2, '0');
  const token = crypto.randomBytes(4).toString('hex').toUpperCase();
  return `MYB-${prefix}-${year}${month}${day}-${token}`;
}
