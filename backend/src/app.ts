import express, { type Express } from 'express';
import type { PrismaClient } from '@prisma/client';
import { candidatesRouter } from './routes/candidatesRouter';
import { uploadRouter } from './routes/uploadRouter';
import { errorMiddleware } from './middleware/errorMiddleware';

export type AppDependencies = {
  prisma: PrismaClient;
};

export function createApp(deps: AppDependencies): Express {
  const app = express();

  app.locals.prisma = deps.prisma;

  app.use(express.json());

  app.get('/', (_req, res) => {
    res.type('text/plain').send('Hello World!');
  });

  app.use('/candidates', candidatesRouter());
  app.use('/upload', uploadRouter());

  app.use(errorMiddleware);

  return app;
}

