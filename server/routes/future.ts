import { Router } from 'express';

// Explicit 501 boundaries for Phase 4 full CMS CRUD modules.
// Public inquiry routes (/api/v1/inquiries/*) and admin foundation (/api/v1/admin/*)
// are implemented separately in Phase 3.

export function createFutureApiRouter(): Router {
  const router = Router();

  const deferredPaths = ['/products', '/origins', '/articles', '/cms'];
  for (const routePrefix of deferredPaths) {
    router.all(routePrefix, (_req, res) => {
      res.status(501).json({
        error: {
          code: 'NOT_IMPLEMENTED',
          message: 'This endpoint is scheduled for Phase 4 CMS development.',
        },
      });
    });
    router.all(`${routePrefix}/*splat`, (_req, res) => {
      res.status(501).json({
        error: {
          code: 'NOT_IMPLEMENTED',
          message: 'This endpoint is scheduled for Phase 4 CMS development.',
        },
      });
    });
  }

  return router;
}
