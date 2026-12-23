import { Router } from 'express';
import { InquiryStatus } from '@prisma/client';
import type { ServerConfig } from '../config/env.ts';
import { getPrismaClient } from '../db/client.ts';
import { createRequireAdminAuth } from '../middleware/auth.ts';
import { requirePermission } from '../middleware/authorize.ts';
import { hasPermission, PERMISSIONS } from '../lib/permissions.ts';

export function createAdminRouter(config: ServerConfig): Router {
  const router = Router();
  const requireAuth = createRequireAdminAuth(config);

  // Every route in this router requires a valid, non-revoked, unexpired DB session.
  router.use(requireAuth);

  // Overview Dashboard Summary (database-backed counts filtered by caller permissions).
  router.get('/dashboard/summary', requirePermission(PERMISSIONS.DASHBOARD_READ), async (req, res, next) => {
    try {
      const prisma = getPrismaClient();
      const perms = req.adminAuth!.permissions;

      const [
        coffeeProductsCount,
        coffeeOriginsCount,
        journalArticlesCount,
        faqEntriesCount,
        mediaAssetsCount,
      ] = await Promise.all([
        prisma.coffeeProduct.count(),
        prisma.coffeeOrigin.count(),
        prisma.journalArticle.count(),
        prisma.faqEntry.count(),
        prisma.mediaAsset.count(),
      ]);

      let inquiries: {
        newContacts: number;
        newSamples: number;
        newQuotes: number;
        totalOpen: number;
      } | null = null;

      if (hasPermission(perms, PERMISSIONS.INQUIRIES_READ)) {
        const [newContacts, newSamples, newQuotes, totalContacts, totalSamples, totalQuotes] =
          await Promise.all([
            prisma.contactInquiry.count({ where: { status: InquiryStatus.NEW } }),
            prisma.sampleRequest.count({ where: { status: InquiryStatus.NEW } }),
            prisma.bulkQuoteRequest.count({ where: { status: InquiryStatus.NEW } }),
            prisma.contactInquiry.count({ where: { status: { notIn: [InquiryStatus.ARCHIVED, InquiryStatus.SPAM] } } }),
            prisma.sampleRequest.count({ where: { status: { notIn: [InquiryStatus.ARCHIVED, InquiryStatus.SPAM] } } }),
            prisma.bulkQuoteRequest.count({ where: { status: { notIn: [InquiryStatus.ARCHIVED, InquiryStatus.SPAM] } } }),
          ]);
        inquiries = {
          newContacts,
          newSamples,
          newQuotes,
          totalOpen: totalContacts + totalSamples + totalQuotes,
        };
      }

      let auditLogCount: number | null = null;
      if (hasPermission(perms, PERMISSIONS.AUDIT_READ)) {
        auditLogCount = await prisma.auditLog.count();
      }

      res.json({
        generatedAt: new Date().toISOString(),
        catalog: {
          coffeeProducts: coffeeProductsCount,
          coffeeOrigins: coffeeOriginsCount,
          journalArticles: journalArticlesCount,
          faqEntries: faqEntriesCount,
          mediaAssets: mediaAssetsCount,
        },
        inquiries,
        auditLogCount,
      });
    } catch (err) {
      next(err);
    }
  });

  // Website content overview (SUPER_ADMIN & CONTENT_MANAGER).
  router.get('/content/overview', requirePermission(PERMISSIONS.CONTENT_READ), async (_req, res, next) => {
    try {
      const prisma = getPrismaClient();
      const [pages, sections, translations, articles, faqs] = await Promise.all([
        prisma.page.count(),
        prisma.pageSection.count(),
        prisma.translation.count(),
        prisma.journalArticle.count(),
        prisma.faqEntry.count(),
      ]);
      res.json({ pages, sections, translations, articles, faqs });
    } catch (err) {
      next(err);
    }
  });

  // Coffee catalog overview (SUPER_ADMIN & CONTENT_MANAGER).
  router.get('/coffee/overview', requirePermission(PERMISSIONS.COFFEE_READ), async (_req, res, next) => {
    try {
      const prisma = getPrismaClient();
      const [categories, origins, farms, products, lots] = await Promise.all([
        prisma.coffeeCategory.count(),
        prisma.coffeeOrigin.count(),
        prisma.farm.count(),
        prisma.coffeeProduct.count(),
        prisma.coffeeLot.count(),
      ]);
      res.json({ categories, origins, farms, products, lots });
    } catch (err) {
      next(err);
    }
  });

  // Buyer inquiries summary (SUPER_ADMIN only — least-privilege PII isolation).
  router.get('/inquiries', requirePermission(PERMISSIONS.INQUIRIES_READ), async (_req, res, next) => {
    try {
      const prisma = getPrismaClient();
      const [contacts, samples, quotes] = await Promise.all([
        prisma.contactInquiry.findMany({
          take: 25,
          orderBy: { createdAt: 'desc' },
          select: {
            id: true,
            referenceNumber: true,
            companyName: true,
            contactName: true,
            email: true,
            country: true,
            topic: true,
            status: true,
            createdAt: true,
          },
        }),
        prisma.sampleRequest.findMany({
          take: 25,
          orderBy: { createdAt: 'desc' },
          select: {
            id: true,
            referenceNumber: true,
            companyName: true,
            contactName: true,
            email: true,
            country: true,
            businessType: true,
            selectedProfiles: true,
            status: true,
            createdAt: true,
          },
        }),
        prisma.bulkQuoteRequest.findMany({
          take: 25,
          orderBy: { createdAt: 'desc' },
          select: {
            id: true,
            referenceNumber: true,
            companyName: true,
            contactName: true,
            email: true,
            country: true,
            coffeeProfile: true,
            volumeRange: true,
            incoterm: true,
            status: true,
            createdAt: true,
          },
        }),
      ]);
      res.json({ contacts, samples, quotes });
    } catch (err) {
      next(err);
    }
  });

  // Privileged user management (SUPER_ADMIN only). Never returns passwordHash or tokens.
  router.get('/users', requirePermission(PERMISSIONS.USERS_READ), async (_req, res, next) => {
    try {
      const prisma = getPrismaClient();
      const users = await prisma.adminUser.findMany({
        orderBy: { createdAt: 'asc' },
        select: {
          id: true,
          email: true,
          fullName: true,
          isActive: true,
          lastLoginAt: true,
          createdAt: true,
          role: { select: { key: true, name: true } },
        },
      });
      res.json({ users });
    } catch (err) {
      next(err);
    }
  });

  // Security settings (SUPER_ADMIN only).
  router.get('/security/settings', requirePermission(PERMISSIONS.SECURITY_MANAGE), async (_req, res, next) => {
    try {
      const prisma = getPrismaClient();
      const settings = await prisma.siteSetting.findMany({
        where: { group: 'security' },
        select: {
          id: true,
          key: true,
          valueJson: true,
          description: true,
          updatedAt: true,
        },
      });
      const activeSessionsCount = await prisma.adminSession.count({
        where: { revokedAt: null, expiresAt: { gt: new Date() } },
      });
      res.json({ settings, activeSessionsCount });
    } catch (err) {
      next(err);
    }
  });

  // Audit logs (SUPER_ADMIN only).
  router.get('/audit-logs', requirePermission(PERMISSIONS.AUDIT_READ), async (_req, res, next) => {
    try {
      const prisma = getPrismaClient();
      const logs = await prisma.auditLog.findMany({
        take: 50,
        orderBy: { createdAt: 'desc' },
        select: {
          id: true,
          action: true,
          resourceType: true,
          resourceId: true,
          summary: true,
          createdAt: true,
          actor: {
            select: { email: true, fullName: true },
          },
        },
      });
      res.json({ logs });
    } catch (err) {
      next(err);
    }
  });

  return router;
}
