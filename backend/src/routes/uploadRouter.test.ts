import request from 'supertest';
import path from 'path';
import fs from 'fs';
import { createApp } from '../app';
import { prisma } from '../infrastructure/prismaClient';

function getUploadDir(): string {
  return path.resolve(__dirname, '..', '..', 'uploads');
}

async function deleteIfExists(filePath: string): Promise<void> {
  try {
    await fs.promises.unlink(filePath);
  } catch (err) {
    const code = (err as { code?: unknown } | null)?.code;
    if (code !== 'ENOENT') throw err;
  }
}

describe('POST /upload', () => {
  afterEach(async () => {
    // Best-effort cleanup of upload directory.
    const uploadDir = getUploadDir();
    try {
      const entries = await fs.promises.readdir(uploadDir);
      await Promise.all(entries.map((f) => deleteIfExists(path.join(uploadDir, f))));
    } catch (err) {
      const code = (err as { code?: unknown } | null)?.code;
      if (code !== 'ENOENT') throw err;
    }
  });

  it('should_upload_pdf_and_return_metadata', async () => {
    const app = createApp({ prisma });

    const response = await request(app)
      .post('/upload')
      .attach('file', Buffer.from('%PDF-1.4\n%fake\n'), {
        filename: 'resume.pdf',
        contentType: 'application/pdf',
      });

    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty('filePath');
    expect(response.body).toHaveProperty('fileType', 'application/pdf');
    expect(String(response.body.filePath)).toMatch(/^uploads\/.+\.pdf$/);
  });

  it('should_upload_docx_and_return_metadata', async () => {
    const app = createApp({ prisma });

    const response = await request(app)
      .post('/upload')
      .attach('file', Buffer.from('PK\x03\x04fake-docx'), {
        filename: 'resume.docx',
        contentType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      });

    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty('filePath');
    expect(response.body).toHaveProperty(
      'fileType',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    );
    expect(String(response.body.filePath)).toMatch(/^uploads\/.+\.docx$/);
  });

  it('should_return_400_when_file_is_missing', async () => {
    const app = createApp({ prisma });

    const response = await request(app).post('/upload');

    expect(response.status).toBe(400);
    expect(response.body).toEqual({
      message: 'Validation error',
      error: 'file is required',
    });
  });

  it('should_return_400_when_file_type_is_not_allowed', async () => {
    const app = createApp({ prisma });

    const response = await request(app)
      .post('/upload')
      .attach('file', Buffer.from('hello'), {
        filename: 'resume.txt',
        contentType: 'text/plain',
      });

    expect(response.status).toBe(400);
    expect(response.body).toEqual({
      message: 'Validation error',
      error: 'Invalid file type',
    });
  });

  it('should_return_400_when_file_is_too_large', async () => {
    const app = createApp({ prisma });

    const tooLarge = Buffer.alloc(10 * 1024 * 1024 + 1, 0);
    const response = await request(app)
      .post('/upload')
      .attach('file', tooLarge, {
        filename: 'resume.pdf',
        contentType: 'application/pdf',
      });

    expect(response.status).toBe(400);
    expect(response.body).toEqual({
      message: 'Validation error',
      error: 'File too large',
    });
  });
});

