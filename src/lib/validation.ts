import { z } from 'zod';
import type { Language } from '../types/content';

// Client-side Zod validation schemas aligned with server/validation/inquiry.ts
// and prisma/schema.prisma for seamless Phase 3 backend integration.

export function getContactSchema(lang: Language) {
  const msg = {
    company: lang === 'am' ? 'እባክዎ የኩባንያ ወይም የድርጅት ስም ያስገቡ (ቢያንስ 2 ፊደላት)።' : 'Please enter your company or organization name (min 2 characters).',
    name: lang === 'am' ? 'እባክዎ ሙሉ ስምዎን ያስገቡ (ቢያንስ 2 ፊደላት)።' : 'Please enter your full name (min 2 characters).',
    email: lang === 'am' ? 'እባክዎ ትክክለኛ የኢሜይል አድራሻ ያስገቡ።' : 'Please enter a valid email address.',
    subject: lang === 'am' ? 'እባክዎ የመልዕክቱን ርዕስ ይምረጡ።' : 'Please select an inquiry topic.',
    message: lang === 'am' ? 'እባክዎ መልዕክትዎን በዝርዝር ይጻፉ (ቢያንስ 10 ፊደላት)።' : 'Please enter a brief message (min 10 characters).',
  };

  return z.object({
    companyName: z.string().trim().min(2, msg.company).max(160),
    contactName: z.string().trim().min(2, msg.name).max(120),
    email: z.string().trim().max(254).email(msg.email),
    country: z.string().trim().max(100).optional(),
    topic: z.string().trim().min(2, msg.subject),
    message: z.string().trim().min(10, msg.message).max(4000),
  });
}

export function getSampleRequestSchema(lang: Language) {
  const msg = {
    company: lang === 'am' ? 'እባክዎ የኩባንያ ስም ያስገቡ።' : 'Please enter your company or roastery name.',
    name: lang === 'am' ? 'እባክዎ የግንኙነት ሰው ስም ያስገቡ።' : 'Please enter your full name.',
    email: lang === 'am' ? 'እባክዎ ትክክለኛ የኢሜይል አድራሻ ያስገቡ።' : 'Please enter a valid business email.',
    country: lang === 'am' ? 'እባክዎ የመድረሻ ሀገር ያስገቡ።' : 'Please enter your destination country.',
    profile: lang === 'am' ? 'እባክዎ ቢያንስ አንድ የቡና መገለጫ ይምረጡ።' : 'Please select at least one coffee profile of interest.',
    message: lang === 'am' ? 'እባክዎ የላቦራቶሪ ወይም የማድረሻ ማስታወሻ ያስገቡ (ቢያንስ 10 ፊደላት)።' : 'Please include roasting goals or delivery notes (min 10 characters).',
  };

  return z.object({
    companyName: z.string().trim().min(2, msg.company).max(160),
    contactName: z.string().trim().min(2, msg.name).max(120),
    email: z.string().trim().max(254).email(msg.email),
    country: z.string().trim().min(2, msg.country).max(100),
    city: z.string().trim().max(100).optional(),
    businessType: z.string().trim().min(2).max(80),
    selectedProfiles: z.array(z.string()).min(1, msg.profile),
    message: z.string().trim().min(10, msg.message).max(4000),
  });
}

export function getBulkRfqSchema(lang: Language) {
  const msg = {
    company: lang === 'am' ? 'እባክዎ የኩባንያ ስም ያስገቡ።' : 'Please enter your company name.',
    name: lang === 'am' ? 'እባክዎ ሙሉ ስምዎን ያስገቡ።' : 'Please enter your full name.',
    email: lang === 'am' ? 'እባክዎ ትክክለኛ የኢሜይል አድራሻ ያስገቡ።' : 'Please enter a valid business email.',
    country: lang === 'am' ? 'እባክዎ የመድረሻ ሀገር እና ወደብ ያስገቡ።' : 'Please specify the destination country or port.',
    volume: lang === 'am' ? 'እባክዎ ግምታዊ መጠን ይምረጡ።' : 'Please select an approximate order volume.',
    message: lang === 'am' ? 'እባክዎ የጥራት ወይም የማጓጓዣ መስፈርቶችን ያስገቡ (ቢያንስ 10 ፊደላት)።' : 'Please share specification or timing requirements (min 10 characters).',
  };

  return z.object({
    companyName: z.string().trim().min(2, msg.company).max(160),
    contactName: z.string().trim().min(2, msg.name).max(120),
    email: z.string().trim().max(254).email(msg.email),
    country: z.string().trim().min(2, msg.country).max(120),
    coffeeProfile: z.string().trim().min(2).max(120),
    processPreference: z.string().trim().min(2).max(80),
    volumeRange: z.string().trim().min(2, msg.volume).max(80),
    incoterm: z.string().trim().min(2).max(60),
    packaging: z.string().trim().min(2).max(80),
    targetWindow: z.string().trim().max(80).optional(),
    message: z.string().trim().min(10, msg.message).max(4000),
  });
}

export function extractFieldErrors(error: z.ZodError): Record<string, string> {
  const fieldErrors: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? 'form');
    if (!fieldErrors[key]) {
      fieldErrors[key] = issue.message;
    }
  }
  return fieldErrors;
}
