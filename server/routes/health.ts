import { Router } from 'express';
import type { ServerConfig } from '../config/env.ts';
import { checkDatabaseStatus } from '../db/client.ts';
import type { HealthResponse, SystemStatusResponse } from '../types/api.ts';

export function createHealthRouter(config: ServerConfig): Router {
  const router = Router();

  // Sanitized liveness endpoint — exposes zero runtime secrets, hostnames, or DB internals.
  router.get('/health', (_req, res) => {
    const payload: HealthResponse = {
      status: 'ok',
      phase: 3,
      service: 'moges-yimer-coffee-exporter',
      timestamp: new Date().toISOString(),
    };
    res.json(payload);
  });

  // Honest capability & database connectivity status without leaking connection strings or errors.
  router.get('/status', async (_req, res) => {
    const database = await checkDatabaseStatus();
    const dbReady = database.configured && database.connected;

    const payload: SystemStatusResponse = {
      phase: 3,
      phaseName: 'Database Architecture, Authentication, RBAC & Public Inquiry Persistence',
      environment: config.isProduction ? 'production' : 'development',
      database,
      auth: {
        enabled: dbReady,
        publicRegistration: false,
        note: dbReady
          ? 'Session-based admin authentication and server-side RBAC are active.'
          : 'Admin authentication requires a connected PostgreSQL database.',
      },
      inquiries: {
        persistenceReady: dbReady,
        emailDelivery: false,
        note: dbReady
          ? 'Contact, Sample, and Bulk RFQ submissions persist directly to PostgreSQL. Email notifications are planned for Phase 5.'
          : 'Inquiry endpoints return HTTP 503 until DATABASE_URL is configured and migrations are applied.',
      },
      cms: {
        enabled: false,
        foundationReady: true,
        note: 'Admin foundation is ready. Full CMS CRUD modules are scheduled for Phase 4.',
      },
      designPreview: {
        available: config.designPreviewEnabled,
        basePath: '/design-preview',
        note: config.designPreviewEnabled
          ? 'Preserved static Google Stitch public UI references (development environment only).'
          : 'Static design preview is disabled in production.',
      },
    };
    res.json(payload);
  });

  return router;
}
