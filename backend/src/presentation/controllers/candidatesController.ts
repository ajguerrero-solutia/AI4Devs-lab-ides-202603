import type { Request, Response, NextFunction } from 'express';
import type { PrismaClient } from '@prisma/client';
import { CandidateService } from '../../application/candidate/candidateService';
import { validateCreateCandidateRequest } from '../../application/candidate/validateCreateCandidateRequest';
import { ValidationError } from '../../shared/errors';

type ErrorResponse = {
  message: string;
  error?: string;
};

export async function createCandidate(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const prisma = req.app.locals.prisma as PrismaClient;
    const service = new CandidateService(prisma);

    const validated = validateCreateCandidateRequest(req.body);
    const created = await service.createCandidate(validated);

    res.status(201).json(created);
  } catch (err: unknown) {
    const prismaCode = (err as { code?: unknown } | null)?.code;
    if (prismaCode === 'P2002') {
      next(new ValidationError('Validation error', 'Email already exists'));
      return;
    }

    next(err as ErrorResponse);
  }
}

