import { Router } from 'express';
import { InquiryStatus } from '@prisma/client';
import { getPrismaClient } from '../db/client.ts';
import { createRateLimiter } from '../middleware/rateLimit.ts';
import {
  bulkQuoteSchema,
  contactInquirySchema,
  sampleRequestSchema,
} from '../validation/inquiry.ts';
import {
  normalizeEmail,
  sanitizeMultiLine,
  sanitizeOptionalSingleLine,
  sanitizeSingleLine,
} from '../lib/sanitize.ts';
import { generateInquiryReference } from '../lib/reference.ts';
import { hashIpAddress } from '../lib/tokens.ts';
import { writeAuditLog } from '../lib/audit.ts';
import type { InquiryCreatedResponse } from '../types/api.ts';

function isBotHoneypotTriggered(website: string | undefined): boolean {
  return typeof website === 'string' && website.trim().length > 0;
}

export function createInquiriesRouter(): Router {
  const router = Router();

  const inquiryRateLimiter = createRateLimiter({
    windowMs: 15 * 60 * 1000,
    maxRequests: 15,
    keyPrefix: 'public-inquiry',
    message: 'Too many submissions from this network. Please wait before trying again.',
  });

  router.post('/contact', inquiryRateLimiter, async (req, res, next) => {
    try {
      const parsed = contactInquirySchema.parse(req.body);
      if (isBotHoneypotTriggered(parsed.website)) {
        res.status(400).json({
          error: {
            code: 'SPAM_DETECTED',
            message: 'Submission could not be accepted.',
          },
        });
        return;
      }

      const prisma = getPrismaClient();
      const referenceNumber = generateInquiryReference('INQ');
      const sourceIpHash = hashIpAddress(req.ip);

      const created = await prisma.$transaction(async (tx) => {
        const record = await tx.contactInquiry.create({
          data: {
            referenceNumber,
            idempotencyKey: parsed.idempotencyKey,
            companyName: sanitizeSingleLine(parsed.companyName),
            contactName: sanitizeSingleLine(parsed.contactName),
            email: normalizeEmail(parsed.email),
            country: sanitizeOptionalSingleLine(parsed.country),
            topic: parsed.topic,
            message: sanitizeMultiLine(parsed.message),
            status: InquiryStatus.NEW,
            sourceIpHash,
          },
          select: {
            id: true,
            referenceNumber: true,
            status: true,
            createdAt: true,
          },
        });

        await writeAuditLog(tx, {
          actorId: null,
          action: 'CONTACT_INQUIRY_CREATED',
          resourceType: 'ContactInquiry',
          resourceId: record.id,
          summary: `New contact inquiry received (${record.referenceNumber}).`,
          ip: req.ip,
          userAgent: req.get('user-agent'),
        });

        return record;
      });

      const payload: InquiryCreatedResponse = {
        referenceNumber: created.referenceNumber,
        status: 'NEW',
        submittedAt: created.createdAt.toISOString(),
        type: 'contact',
      };
      res.status(201).json(payload);
    } catch (err) {
      next(err);
    }
  });

  router.post('/sample', inquiryRateLimiter, async (req, res, next) => {
    try {
      const parsed = sampleRequestSchema.parse(req.body);
      if (isBotHoneypotTriggered(parsed.website)) {
        res.status(400).json({
          error: {
            code: 'SPAM_DETECTED',
            message: 'Submission could not be accepted.',
          },
        });
        return;
      }

      const prisma = getPrismaClient();
      const referenceNumber = generateInquiryReference('SMP');
      const sourceIpHash = hashIpAddress(req.ip);
      const uniqueProfiles = Array.from(new Set(parsed.selectedProfiles));

      const created = await prisma.$transaction(async (tx) => {
        const record = await tx.sampleRequest.create({
          data: {
            referenceNumber,
            idempotencyKey: parsed.idempotencyKey,
            companyName: sanitizeSingleLine(parsed.companyName),
            contactName: sanitizeSingleLine(parsed.contactName),
            email: normalizeEmail(parsed.email),
            country: sanitizeSingleLine(parsed.country),
            city: sanitizeOptionalSingleLine(parsed.city),
            businessType: parsed.businessType,
            selectedProfiles: uniqueProfiles,
            message: sanitizeMultiLine(parsed.message),
            status: InquiryStatus.NEW,
            sourceIpHash,
          },
          select: {
            id: true,
            referenceNumber: true,
            status: true,
            createdAt: true,
          },
        });

        await writeAuditLog(tx, {
          actorId: null,
          action: 'SAMPLE_REQUEST_CREATED',
          resourceType: 'SampleRequest',
          resourceId: record.id,
          summary: `New sample request received (${record.referenceNumber}).`,
          ip: req.ip,
          userAgent: req.get('user-agent'),
        });

        return record;
      });

      const payload: InquiryCreatedResponse = {
        referenceNumber: created.referenceNumber,
        status: 'NEW',
        submittedAt: created.createdAt.toISOString(),
        type: 'sample',
      };
      res.status(201).json(payload);
    } catch (err) {
      next(err);
    }
  });

  router.post('/quote', inquiryRateLimiter, async (req, res, next) => {
    try {
      const parsed = bulkQuoteSchema.parse(req.body);
      if (isBotHoneypotTriggered(parsed.website)) {
        res.status(400).json({
          error: {
            code: 'SPAM_DETECTED',
            message: 'Submission could not be accepted.',
          },
        });
        return;
      }

      const prisma = getPrismaClient();
      const referenceNumber = generateInquiryReference('RFQ');
      const sourceIpHash = hashIpAddress(req.ip);

      const created = await prisma.$transaction(async (tx) => {
        const record = await tx.bulkQuoteRequest.create({
          data: {
            referenceNumber,
            idempotencyKey: parsed.idempotencyKey,
            companyName: sanitizeSingleLine(parsed.companyName),
            contactName: sanitizeSingleLine(parsed.contactName),
            email: normalizeEmail(parsed.email),
            country: sanitizeSingleLine(parsed.country),
            coffeeProfile: parsed.coffeeProfile,
            processPreference: parsed.processPreference,
            volumeRange: parsed.volumeRange,
            incoterm: parsed.incoterm,
            packaging: parsed.packaging,
            targetWindow: sanitizeOptionalSingleLine(parsed.targetWindow),
            message: sanitizeMultiLine(parsed.message),
            status: InquiryStatus.NEW,
            sourceIpHash,
          },
          select: {
            id: true,
            referenceNumber: true,
            status: true,
            createdAt: true,
          },
        });

        await writeAuditLog(tx, {
          actorId: null,
          action: 'BULK_QUOTE_CREATED',
          resourceType: 'BulkQuoteRequest',
          resourceId: record.id,
          summary: `New bulk quotation request received (${record.referenceNumber}).`,
          ip: req.ip,
          userAgent: req.get('user-agent'),
        });

        return record;
      });

      const payload: InquiryCreatedResponse = {
        referenceNumber: created.referenceNumber,
        status: 'NEW',
        submittedAt: created.createdAt.toISOString(),
        type: 'quote',
      };
      res.status(201).json(payload);
    } catch (err) {
      next(err);
    }
  });

  return router;
}
