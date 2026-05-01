import { ValidationError } from '../../shared/errors';
import type {
  CreateCandidateRequest,
  CreateEducationRequest,
  CreateResumeRequest,
  CreateWorkExperienceRequest,
} from './types';

const NAME_REGEX = /^[A-Za-zÀ-ÖØ-öø-ÿ]+$/u;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const SPANISH_PHONE_REGEX = /^(6|7|9)\d{8}$/;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}

function optionalString(value: unknown): string | null | undefined {
  if (value === undefined) return undefined;
  if (value === null) return null;
  if (typeof value !== 'string') throw new ValidationError('Validation error', 'Expected string');
  return value;
}

function assertMaxLength(field: string, value: string, max: number): void {
  if (value.length > max) {
    throw new ValidationError('Validation error', `${field} must be at most ${max} characters`);
  }
}

function assertValidDateTime(field: string, value: string): void {
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) {
    throw new ValidationError('Validation error', `${field} must be a valid date-time`);
  }
}

function parseEducation(value: unknown): CreateEducationRequest {
  if (!isRecord(value)) throw new ValidationError('Validation error', 'Invalid education item');

  const institution = value.institution;
  const title = value.title;
  const startDate = value.startDate;
  const endDate = value.endDate;

  if (!isNonEmptyString(institution)) {
    throw new ValidationError('Validation error', 'Education institution is required');
  }
  assertMaxLength('institution', institution, 100);

  if (!isNonEmptyString(title)) {
    throw new ValidationError('Validation error', 'Education title is required');
  }
  assertMaxLength('title', title, 250);

  if (!isNonEmptyString(startDate)) {
    throw new ValidationError('Validation error', 'Education startDate is required');
  }
  assertValidDateTime('startDate', startDate);

  const normalizedEndDate = optionalString(endDate);
  if (typeof normalizedEndDate === 'string' && normalizedEndDate.trim().length > 0) {
    assertValidDateTime('endDate', normalizedEndDate);
  }

  return {
    institution: institution.trim(),
    title: title.trim(),
    startDate,
    endDate: normalizedEndDate ?? null,
  };
}

function parseWorkExperience(value: unknown): CreateWorkExperienceRequest {
  if (!isRecord(value)) throw new ValidationError('Validation error', 'Invalid workExperience item');

  const company = value.company;
  const position = value.position;
  const description = value.description;
  const startDate = value.startDate;
  const endDate = value.endDate;

  if (!isNonEmptyString(company)) {
    throw new ValidationError('Validation error', 'Work experience company is required');
  }
  assertMaxLength('company', company, 100);

  if (!isNonEmptyString(position)) {
    throw new ValidationError('Validation error', 'Work experience position is required');
  }
  assertMaxLength('position', position, 100);

  const normalizedDescription = optionalString(description);
  if (typeof normalizedDescription === 'string') {
    assertMaxLength('description', normalizedDescription, 200);
  }

  if (!isNonEmptyString(startDate)) {
    throw new ValidationError('Validation error', 'Work experience startDate is required');
  }
  assertValidDateTime('startDate', startDate);

  const normalizedEndDate = optionalString(endDate);
  if (typeof normalizedEndDate === 'string' && normalizedEndDate.trim().length > 0) {
    assertValidDateTime('endDate', normalizedEndDate);
  }

  return {
    company: company.trim(),
    position: position.trim(),
    description: normalizedDescription ?? null,
    startDate,
    endDate: normalizedEndDate ?? null,
  };
}

function parseResume(value: unknown): CreateResumeRequest {
  if (!isRecord(value)) throw new ValidationError('Validation error', 'Invalid cv object');

  const filePath = value.filePath;
  const fileType = value.fileType;

  if (!isNonEmptyString(filePath)) {
    throw new ValidationError('Validation error', 'cv.filePath is required');
  }
  assertMaxLength('filePath', filePath, 500);

  if (!isNonEmptyString(fileType)) {
    throw new ValidationError('Validation error', 'cv.fileType is required');
  }
  assertMaxLength('fileType', fileType, 50);

  return { filePath, fileType };
}

export function validateCreateCandidateRequest(body: unknown): CreateCandidateRequest {
  if (!isRecord(body)) {
    throw new ValidationError('Validation error', 'Request body must be an object');
  }

  const firstName = body.firstName;
  const lastName = body.lastName;
  const email = body.email;
  const phone = body.phone;
  const address = body.address;
  const educations = body.educations;
  const workExperiences = body.workExperiences;
  const cv = body.cv;

  if (!isNonEmptyString(firstName)) {
    throw new ValidationError('Validation error', 'firstName is required');
  }
  if (firstName.trim().length < 2 || firstName.trim().length > 100 || !NAME_REGEX.test(firstName.trim())) {
    throw new ValidationError(
      'Validation error',
      'firstName must be 2-100 characters and contain letters only'
    );
  }

  if (!isNonEmptyString(lastName)) {
    throw new ValidationError('Validation error', 'lastName is required');
  }
  if (lastName.trim().length < 2 || lastName.trim().length > 100 || !NAME_REGEX.test(lastName.trim())) {
    throw new ValidationError('Validation error', 'lastName must be 2-100 characters and contain letters only');
  }

  if (!isNonEmptyString(email)) {
    throw new ValidationError('Validation error', 'email is required');
  }
  assertMaxLength('email', email, 255);
  if (!EMAIL_REGEX.test(email)) {
    throw new ValidationError('Validation error', 'email must be a valid email');
  }

  const normalizedPhone = optionalString(phone);
  if (typeof normalizedPhone === 'string') {
    assertMaxLength('phone', normalizedPhone, 15);
    if (normalizedPhone.trim().length > 0 && !SPANISH_PHONE_REGEX.test(normalizedPhone.trim())) {
      throw new ValidationError('Validation error', 'phone must match Spanish format (6|7|9)XXXXXXXX');
    }
  }

  const normalizedAddress = optionalString(address);
  if (typeof normalizedAddress === 'string') {
    assertMaxLength('address', normalizedAddress, 100);
  }

  const parsedEducations: CreateEducationRequest[] | undefined = educations === undefined ? undefined : (() => {
    if (!Array.isArray(educations)) throw new ValidationError('Validation error', 'educations must be an array');
    if (educations.length > 3) throw new ValidationError('Validation error', 'Maximum of 3 education records allowed');
    return educations.map(parseEducation);
  })();

  const parsedWorkExperiences: CreateWorkExperienceRequest[] | undefined =
    workExperiences === undefined
      ? undefined
      : (() => {
          if (!Array.isArray(workExperiences)) {
            throw new ValidationError('Validation error', 'workExperiences must be an array');
          }
          return workExperiences.map(parseWorkExperience);
        })();

  const parsedCv = cv === undefined ? undefined : parseResume(cv);

  return {
    firstName: firstName.trim(),
    lastName: lastName.trim(),
    email: email.trim(),
    phone: typeof normalizedPhone === 'string' ? normalizedPhone.trim() : normalizedPhone,
    address: typeof normalizedAddress === 'string' ? normalizedAddress.trim() : normalizedAddress,
    educations: parsedEducations,
    workExperiences: parsedWorkExperiences,
    cv: parsedCv,
  };
}

