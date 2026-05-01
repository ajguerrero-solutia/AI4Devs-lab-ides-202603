import type { NextFunction, Request, Response } from 'express';
import { HttpError } from '../shared/errors';

type ErrorResponse = {
  message: string;
  error?: string;
};

function isHttpErrorLike(value: unknown): value is { statusCode: number; message: string; details?: string } {
  if (value instanceof HttpError) return true;
  if (typeof value !== 'object' || value === null) return false;

  const v = value as { statusCode?: unknown; message?: unknown; details?: unknown };
  return typeof v.statusCode === 'number' && typeof v.message === 'string' && (v.details === undefined || typeof v.details === 'string');
}

export function errorMiddleware(
  err: unknown,
  _req: Request,
  res: Response<ErrorResponse>,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  _next: NextFunction
): void {
  if (isHttpErrorLike(err)) {
    res.status(err.statusCode).json({ message: err.message, error: err.details });
    return;
  }

  // eslint-disable-next-line no-console
  console.error(err);
  res.status(500).json({ message: 'Internal server error' });
}

