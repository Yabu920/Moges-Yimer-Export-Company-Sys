import type { Request, Response, NextFunction } from 'express';
import { ZodError } from 'zod';
import { DatabaseUnavailableError, isPrismaConnectivityError } from '../db/client.ts';
import { formatZodFieldErrors } from '../validation/inquiry.ts';

export function notFoundApiHandler(_req: Request, res: Response): void {
  res.status(404).json({
    error: {
      code: 'NOT_FOUND',
      message: 'API route not found.',
    },
  });
}

export function errorHandler(err: unknown, _req: Request, res: Response, _next: NextFunction): void {
  if (res.headersSent) {
    return;
  }

  if (err instanceof ZodError) {
    res.status(400).json({
      error: {
        code: 'VALIDATION_ERROR',
        message: 'Please review the highlighted fields and try again.',
        fieldErrors: formatZodFieldErrors(err),
      },
    });
    return;
  }

  if (err instanceof DatabaseUnavailableError || isPrismaConnectivityError(err)) {
    res.status(503).json({
      error: {
        code: 'DATABASE_UNAVAILABLE',
        message: 'Database service is unavailable. Please configure DATABASE_URL and ensure PostgreSQL is reachable.',
      },
    });
    return;
  }

  // Handle malformed JSON body from express.json()
  if (err && typeof err === 'object' && 'type' in err && (err as { type?: string }).type === 'entity.parse.failed') {
    res.status(400).json({
      error: {
        code: 'INVALID_JSON',
        message: 'Request body must be valid JSON.',
      },
    });
    return;
  }

  const prismaCode = err && typeof err === 'object' && 'code' in err ? String((err as { code?: unknown }).code) : null;
  if (prismaCode === 'P2002') {
    res.status(409).json({
      error: {
        code: 'DUPLICATE_RECORD',
        message: 'A matching record has already been submitted.',
      },
    });
    return;
  }
  if (prismaCode === 'P2025') {
    res.status(404).json({
      error: {
        code: 'RECORD_NOT_FOUND',
        message: 'Requested record was not found.',
      },
    });
    return;
  }

  // Log error type only — never leak stack traces, SQL, or tokens in HTTP responses.
  console.error('[server] Unhandled error:', err instanceof Error ? err.name : 'UnknownError');
  res.status(500).json({
    error: {
      code: 'INTERNAL_ERROR',
      message: 'An unexpected error occurred.',
    },
  });
}
