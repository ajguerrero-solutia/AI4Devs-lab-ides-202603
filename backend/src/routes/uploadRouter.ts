import { Router, type NextFunction, type Request, type Response } from 'express';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { createUploadHandler } from '../presentation/controllers/uploadController';
import { ValidationError } from '../shared/errors';

const MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024;

const ALLOWED_EXTENSIONS = new Set(['.pdf', '.docx']);
const ALLOWED_MIME_TYPES = new Set([
  'application/pdf',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
]);

const uploadDir = path.resolve(__dirname, '..', '..', 'uploads');

function ensureUploadDirExists(): void {
  fs.mkdirSync(uploadDir, { recursive: true });
}

function safeExtension(originalName: string): string {
  const ext = path.extname(originalName).toLowerCase();
  return ALLOWED_EXTENSIONS.has(ext) ? ext : '';
}

function buildSafeFilename(originalName: string): string {
  const ext = safeExtension(originalName);
  if (!ext) {
    throw new ValidationError('Validation error', 'Invalid file type');
  }
  const id = globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(16).slice(2)}`;
  return `${id}${ext}`;
}

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => {
    ensureUploadDirExists();
    cb(null, uploadDir);
  },
  filename: (_req, file, cb) => {
    try {
      const name = buildSafeFilename(file.originalname);
      cb(null, name);
    } catch (err) {
      cb(err as Error, '');
    }
  },
});

const upload = multer({
  storage,
  limits: { fileSize: MAX_FILE_SIZE_BYTES },
  fileFilter: (_req, file, cb) => {
    const ext = safeExtension(file.originalname);
    const mimeAllowed = ALLOWED_MIME_TYPES.has(file.mimetype);
    if (!ext || !mimeAllowed) {
      cb(new ValidationError('Validation error', 'Invalid file type'));
      return;
    }
    cb(null, true);
  },
});

export function uploadRouter(): Router {
  const router = Router();

  router.post(
    '/',
    upload.single('file'),
    createUploadHandler(uploadDir),
    (err: unknown, _req: Request, _res: Response, next: NextFunction) => {
      if (err && typeof err === 'object' && (err as { name?: unknown }).name === 'MulterError') {
        const code = (err as { code?: unknown }).code;
        if (code === 'LIMIT_FILE_SIZE') {
          next(new ValidationError('Validation error', 'File too large'));
          return;
        }
      }
      next(err);
    }
  );

  return router;
}

