import { z } from 'zod';

// Server-side Zod validation contracts for public buyer forms and admin auth endpoints.
// Note: `website` is an optional anti-spam honeypot field (hidden in UI, empty for real users).

const honeypotSchema = z.string().max(200).optional().default('');
const idempotencyKeySchema = z
  .string()
  .trim()
  .min(16, 'Invalid submission key.')
  .max(128, 'Invalid submission key.')
  .regex(/^[A-Za-z0-9_-]+$/, 'Invalid submission key format.');

export const contactInquirySchema = z.object({
  companyName: z.string().trim().min(2, 'Please enter your company or organization name.').max(160),
  contactName: z.string().trim().min(2, 'Please enter your full name.').max(120),
  email: z.string().trim().max(254).email('Please enter a valid business email address.'),
  country: z.string().trim().max(100).optional().default(''),
  topic: z.enum(['general', 'sourcing', 'partnership', 'documentation'], {
    error: 'Please select a valid inquiry topic.',
  }),
  message: z.string().trim().min(10, 'Please enter at least 10 characters.').max(4000),
  idempotencyKey: idempotencyKeySchema,
  website: honeypotSchema,
});

export const sampleRequestSchema = z.object({
  companyName: z.string().trim().min(2, 'Please enter your company or roastery name.').max(160),
  contactName: z.string().trim().min(2, 'Please enter your full name.').max(120),
  email: z.string().trim().max(254).email('Please enter a valid business email address.'),
  country: z.string().trim().min(2, 'Please enter your destination country.').max(100),
  city: z.string().trim().max(100).optional().default(''),
  businessType: z.enum(['roastery', 'importer', 'distributor', 'lab'], {
    error: 'Please select a valid business type.',
  }),
  selectedProfiles: z
    .array(z.string().trim().min(2).max(100).regex(/^[a-z0-9-]+$/))
    .min(1, 'Please select at least one coffee profile.')
    .max(10),
  message: z.string().trim().min(10, 'Please include at least 10 characters of notes.').max(4000),
  idempotencyKey: idempotencyKeySchema,
  website: honeypotSchema,
});

export const bulkQuoteSchema = z.object({
  companyName: z.string().trim().min(2, 'Please enter your company name.').max(160),
  contactName: z.string().trim().min(2, 'Please enter your full name.').max(120),
  email: z.string().trim().max(254).email('Please enter a valid business email address.'),
  country: z.string().trim().min(2, 'Please specify destination country or port.').max(120),
  coffeeProfile: z.string().trim().min(2).max(120).regex(/^[a-z0-9-]+$/),
  processPreference: z.enum(['washed', 'natural', 'flexible']),
  volumeRange: z.enum(['lcl', '1-fcl', 'multi-fcl', 'tbd']),
  incoterm: z.enum(['FOB Djibouti', 'CIF Destination Port', 'CFR Destination Port']),
  packaging: z.enum(['60kg-jute-liner', '60kg-jute', 'custom']),
  targetWindow: z.string().trim().max(80).optional().default(''),
  message: z.string().trim().min(10, 'Please share at least 10 characters of requirements.').max(4000),
  idempotencyKey: idempotencyKeySchema,
  website: honeypotSchema,
});

export const adminLoginSchema = z.object({
  email: z.string().trim().max(254).email('Please enter a valid email address.'),
  password: z.string().min(1, 'Password is required.').max(128),
});

export const changePasswordSchema = z.object({
  currentPassword: z.string().min(1, 'Current password is required.').max(128),
  newPassword: z.string().min(12, 'New password must be at least 12 characters.').max(128),
});

export type ContactInquiryInput = z.infer<typeof contactInquirySchema>;
export type SampleRequestInput = z.infer<typeof sampleRequestSchema>;
export type BulkQuoteInput = z.infer<typeof bulkQuoteSchema>;
export type AdminLoginInput = z.infer<typeof adminLoginSchema>;
export type ChangePasswordInput = z.infer<typeof changePasswordSchema>;

export function formatZodFieldErrors(error: z.ZodError): Record<string, string> {
  const fieldErrors: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? 'form');
    if (!fieldErrors[key]) {
      fieldErrors[key] = issue.message;
    }
  }
  return fieldErrors;
}
