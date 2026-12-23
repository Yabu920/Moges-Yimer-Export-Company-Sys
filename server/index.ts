import express from 'express';
import cookieParser from 'cookie-parser';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { loadServerConfig, type ServerConfig } from './config/env.ts';
import { createSecurityHeaders } from './middleware/security.ts';
import { createCsrfProtection } from './middleware/csrf.ts';
import { errorHandler, notFoundApiHandler } from './middleware/errorHandler.ts';
import { createHealthRouter } from './routes/health.ts';
import { createInquiriesRouter } from './routes/inquiries.ts';
import { createAdminAuthRouter } from './routes/adminAuth.ts';
import { createAdminRouter } from './routes/admin.ts';
import { createFutureApiRouter } from './routes/future.ts';
import { createDesignPreviewRouter } from './routes/designPreview.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const STITCH_DIR = path.join(ROOT_DIR, 'stitch_moges_yimer_coffee_exporter_platform (2)');

export function createApiApp(config: ServerConfig): express.Express {
  const app = express();
  app.set('trust proxy', 1);
  app.disable('x-powered-by');

  app.use(createSecurityHeaders(config));
  app.use(cookieParser());
  app.use(express.json({ limit: '100kb' }));

  const csrfProtection = createCsrfProtection(config);

  // Sanitized health & honest status endpoints
  app.use('/api', createHealthRouter(config));

  // Public inquiry submission endpoints (rate-limited, Zod-validated, CSRF-checked)
  app.use('/api/v1/inquiries', csrfProtection, createInquiriesRouter());

  // Admin auth endpoints (no public registration)
  app.use('/api/v1/admin/auth', csrfProtection, createAdminAuthRouter(config));

  // Protected admin foundation endpoints (requireAuth + server-side RBAC)
  app.use('/api/v1/admin', csrfProtection, createAdminRouter(config));

  // Remaining Phase 4 CMS boundaries (honest 501)
  app.use('/api/v1', createFutureApiRouter());
  app.use('/api', notFoundApiHandler);
  app.use('/api', errorHandler);

  // Static Google Stitch design previews strictly restricted to development environments.
  if (config.designPreviewEnabled && fs.existsSync(STITCH_DIR)) {
    app.use('/design-preview', createDesignPreviewRouter(STITCH_DIR));
  } else {
    app.use('/design-preview', (_req, res) => {
      res.status(404).json({
        error: {
          code: 'NOT_FOUND',
          message: 'Design previews are disabled in production.',
        },
      });
    });
  }

  return app;
}

export async function startServer(): Promise<void> {
  const config = loadServerConfig();
  const app = createApiApp(config);

  // Serve Vite middlewares in development, built dist/ in production
  if (!config.isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      root: ROOT_DIR,
      server: { middlewareMode: true, hmr: false },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(DIST_DIR));
    app.get('/*splat', (_req, res) => {
      const indexHtml = path.join(DIST_DIR, 'index.html');
      if (fs.existsSync(indexHtml)) {
        res.sendFile(indexHtml);
        return;
      }
      res.status(503).send('Application build not found. Run npm run build first.');
    });
  }

  app.use(errorHandler);

  app.listen(config.port, config.host, () => {
    console.log(
      `Moges Yimer Beyene Coffee Exporter (Phase 3) running at http://${config.host}:${config.port} (${config.nodeEnv})`
    );
  });
}
