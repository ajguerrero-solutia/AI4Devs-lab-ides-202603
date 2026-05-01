import request from 'supertest';
import { createApp } from '../app';
import { prisma } from '../infrastructure/prismaClient';

describe('GET /', () => {
    it('responds with Hello World!', async () => {
        const app = createApp({ prisma });
        const response = await request(app).get('/');
        expect(response.statusCode).toBe(200);
        expect(response.text).toBe('Hello World!');
    });
});
