export type CreateEducationRequest = {
  institution: string;
  title: string;
  startDate: string;
  endDate?: string | null;
};

export type CreateWorkExperienceRequest = {
  company: string;
  position: string;
  description?: string | null;
  startDate: string;
  endDate?: string | null;
};

export type CreateResumeRequest = {
  filePath: string;
  fileType: string;
};

export type CreateCandidateRequest = {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string | null;
  address?: string | null;
  educations?: CreateEducationRequest[];
  workExperiences?: CreateWorkExperienceRequest[];
  cv?: CreateResumeRequest;
};

export type CreateCandidateResponse = {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string | null;
  address: string | null;
};

export type ErrorResponse = {
  message: string;
  error?: string;
};

function getApiBaseUrl(): string {
  return process.env.REACT_APP_API_BASE_URL ?? 'http://localhost:3010';
}

export async function createCandidate(request: CreateCandidateRequest): Promise<CreateCandidateResponse> {
  const response = await fetch(`${getApiBaseUrl()}/candidates`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(request),
  });

  if (!response.ok) {
    const body = (await response.json().catch(() => null)) as ErrorResponse | null;
    const message = body?.message ?? 'Request failed';
    const details = body?.error ? `: ${body.error}` : '';
    throw new Error(`${message}${details}`);
  }

  return (await response.json()) as CreateCandidateResponse;
}

