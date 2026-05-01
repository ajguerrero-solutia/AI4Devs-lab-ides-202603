import type { NextFunction, Request, Response } from 'express';
import path from 'path';
import { ValidationError } from '../../shared/errors';

type FileUploadResponse = {
  filePath: string;
  fileType: string;
};

function toPosixPath(value: string): string {
  return value.split(path.sep).join('/');
}

export function createUploadHandler(uploadDirAbsolute: string) {
  return function uploadHandler(
    req: Request,
    res: Response<FileUploadResponse>,
    next: NextFunction
  ): void {
    try {
      if (!req.file) {
        throw new ValidationError('Validation error', 'file is required');
      }

      // Ensure the stored file is under the expected directory (defense-in-depth).
      const storedPath = path.resolve(uploadDirAbsolute, req.file.filename);
      if (!storedPath.startsWith(path.resolve(uploadDirAbsolute))) {
        throw new ValidationError('Validation error', 'Invalid file path');
      }

      const filePath = toPosixPath(path.join('uploads', req.file.filename));

      res.status(200).json({
        filePath,
        fileType: req.file.mimetype,
      });
    } catch (err) {
      next(err);
    }
  };
}

