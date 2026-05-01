import { validateCreateCandidateRequest } from './validateCreateCandidateRequest';

describe('validateCreateCandidateRequest', () => {
  it('should_validate_minimal_payload_when_required_fields_present', () => {
    const payload = { firstName: 'John', lastName: 'Doe', email: 'john.doe@example.com' };

    const result = validateCreateCandidateRequest(payload);

    expect(result).toEqual({
      firstName: 'John',
      lastName: 'Doe',
      email: 'john.doe@example.com',
      phone: undefined,
      address: undefined,
      educations: undefined,
      workExperiences: undefined,
      cv: undefined,
    });
  });

  it('should_throw_when_more_than_three_educations_provided', () => {
    const payload = {
      firstName: 'John',
      lastName: 'Doe',
      email: 'john.doe@example.com',
      educations: [
        { institution: 'Uni 1', title: 'T1', startDate: '2020-01-01T00:00:00.000Z' },
        { institution: 'Uni 2', title: 'T2', startDate: '2020-01-01T00:00:00.000Z' },
        { institution: 'Uni 3', title: 'T3', startDate: '2020-01-01T00:00:00.000Z' },
        { institution: 'Uni 4', title: 'T4', startDate: '2020-01-01T00:00:00.000Z' },
      ],
    };

    expect(() => validateCreateCandidateRequest(payload)).toThrow('Validation error');
  });

  it('should_throw_when_phone_is_invalid_spanish_format', () => {
    const payload = {
      firstName: 'John',
      lastName: 'Doe',
      email: 'john.doe@example.com',
      phone: '123',
    };

    expect(() => validateCreateCandidateRequest(payload)).toThrow('Validation error');
  });

  it('should_throw_when_email_is_invalid', () => {
    const payload = { firstName: 'John', lastName: 'Doe', email: 'not-an-email' };

    expect(() => validateCreateCandidateRequest(payload)).toThrow('Validation error');
  });
});

