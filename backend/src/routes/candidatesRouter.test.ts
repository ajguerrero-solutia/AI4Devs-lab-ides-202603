import request from 'supertest';
import { createApp } from '../app';
import type { PrismaClient } from '@prisma/client';

type PrismaTx = {
  candidate: {
    create: jest.Mock;
  };
};

type PrismaMock = {
  $transaction: jest.Mock;
};

describe('POST /candidates', () => {
  beforeEach(() => {
    jest.spyOn(console, 'error').mockImplementation(() => undefined);
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('should_create_candidate_and_return_201_when_payload_is_valid', async () => {
    const tx: PrismaTx = {
      candidate: {
        create: jest.fn().mockResolvedValue({
          id: 1,
          firstName: 'John',
          lastName: 'Doe',
          email: 'john.doe@example.com',
          phone: null,
          address: null,
        }),
      },
    };

    const prisma: PrismaMock = {
      $transaction: jest.fn(async (fn: (tx: PrismaTx) => unknown) => fn(tx)),
    };

    const app = createApp({ prisma: prisma as unknown as PrismaClient });

    const response = await request(app).post('/candidates').send({
      firstName: 'John',
      lastName: 'Doe',
      email: 'john.doe@example.com',
    });

    expect(response.status).toBe(201);
    expect(response.body).toEqual({
      id: 1,
      firstName: 'John',
      lastName: 'Doe',
      email: 'john.doe@example.com',
      phone: null,
      address: null,
    });
    expect(prisma.$transaction).toHaveBeenCalledTimes(1);
    expect(tx.candidate.create).toHaveBeenCalledTimes(1);
  });

  it('should_return_400_when_validation_fails', async () => {
    const prisma: PrismaMock = {
      $transaction: jest.fn(),
    };

    const app = createApp({ prisma: prisma as unknown as PrismaClient });

    const response = await request(app).post('/candidates').send({
      lastName: 'Doe',
      email: 'john.doe@example.com',
    });

    expect(response.status).toBe(400);
    expect(response.body).toEqual({
      message: 'Validation error',
      error: 'firstName is required',
    });
  });

  it('should_return_400_when_email_is_duplicate', async () => {
    const prisma: PrismaMock = {
      $transaction: jest.fn(async () => {
        throw { code: 'P2002' };
      }),
    };

    const app = createApp({ prisma: prisma as unknown as PrismaClient });

    const response = await request(app).post('/candidates').send({
      firstName: 'John',
      lastName: 'Doe',
      email: 'john.doe@example.com',
    });

    expect(response.status).toBe(400);
    expect(response.body).toEqual({
      message: 'Validation error',
      error: 'Email already exists',
    });
  });

  it('should_return_500_when_unexpected_error_happens', async () => {
    const prisma: PrismaMock = {
      $transaction: jest.fn(async () => {
        throw new Error('boom');
      }),
    };

    const app = createApp({ prisma: prisma as unknown as PrismaClient });

    const response = await request(app).post('/candidates').send({
      firstName: 'John',
      lastName: 'Doe',
      email: 'john.doe@example.com',
    });

    expect(response.status).toBe(500);
    expect(response.body).toEqual({ message: 'Internal server error' });
  });
});

