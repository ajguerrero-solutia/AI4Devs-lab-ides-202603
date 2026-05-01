import type { PrismaClient } from '@prisma/client';
import type { CreateCandidateRequest, CreateCandidateResponse } from './types';

export class CandidateService {
  constructor(private readonly prisma: PrismaClient) {}

  async createCandidate(request: CreateCandidateRequest): Promise<CreateCandidateResponse> {
    const now = new Date();

    const created = await this.prisma.$transaction(async (tx) => {
      const candidate = await tx.candidate.create({
        data: {
          firstName: request.firstName,
          lastName: request.lastName,
          email: request.email,
          phone: request.phone ?? null,
          address: request.address ?? null,
          educations: request.educations?.length
            ? {
                create: request.educations.map((e) => ({
                  institution: e.institution,
                  title: e.title,
                  startDate: new Date(e.startDate),
                  endDate: e.endDate ? new Date(e.endDate) : null,
                })),
              }
            : undefined,
          workExperiences: request.workExperiences?.length
            ? {
                create: request.workExperiences.map((w) => ({
                  company: w.company,
                  position: w.position,
                  description: w.description ?? null,
                  startDate: new Date(w.startDate),
                  endDate: w.endDate ? new Date(w.endDate) : null,
                })),
              }
            : undefined,
          resumes: request.cv
            ? {
                create: [
                  {
                    filePath: request.cv.filePath,
                    fileType: request.cv.fileType,
                    uploadDate: now,
                  },
                ],
              }
            : undefined,
        },
        select: {
          id: true,
          firstName: true,
          lastName: true,
          email: true,
          phone: true,
          address: true,
        },
      });

      return candidate;
    });

    return created;
  }
}

