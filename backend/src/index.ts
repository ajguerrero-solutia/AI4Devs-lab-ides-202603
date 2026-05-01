import dotenv from 'dotenv';
import { createApp } from './app';
import { prisma } from './infrastructure/prismaClient';

dotenv.config();

const port = Number(process.env.PORT ?? 3010);

const app = createApp({ prisma });

app.listen(port, () => {
  // eslint-disable-next-line no-console
  console.log(`Server is running at http://localhost:${port}`);
});
