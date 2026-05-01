import { Router } from 'express';
import { createCandidate } from '../presentation/controllers/candidatesController';

export function candidatesRouter(): Router {
  const router = Router();

  router.post('/', createCandidate);

  return router;
}

