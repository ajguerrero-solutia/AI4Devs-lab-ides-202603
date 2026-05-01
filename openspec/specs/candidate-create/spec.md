## ADDED Requirements

### Requirement: Recruiter can access candidate creation from the dashboard
The system MUST provide a clearly visible entry point on the recruiter dashboard that allows starting the candidate creation workflow.

#### Scenario: Recruiter starts candidate creation
- **WHEN** the recruiter clicks the “Add Candidate” button/link on the dashboard
- **THEN** the system navigates to the candidate creation form

### Requirement: Recruiter can create a candidate with validated personal data
The system MUST allow creating a candidate with the required personal fields and enforce validation rules aligned with the documented data model.

#### Scenario: Successful candidate creation with required fields
- **WHEN** the recruiter submits a candidate with valid `firstName`, `lastName`, and `email`
- **THEN** the system creates the candidate and returns a successful response

#### Scenario: Validation failure for missing required fields
- **WHEN** the recruiter submits the form with any required field missing
- **THEN** the system rejects the request and returns a validation error

#### Scenario: Validation failure for invalid email format
- **WHEN** the recruiter submits a candidate with an invalid email format
- **THEN** the system rejects the request and returns a validation error

#### Scenario: Validation failure for duplicate email
- **WHEN** the recruiter submits a candidate with an email that already exists
- **THEN** the system rejects the request and returns an error indicating the email is already in use

#### Scenario: Validation failure for invalid phone number format
- **WHEN** the recruiter provides `phone` that does not match the expected Spanish format
- **THEN** the system rejects the request and returns a validation error

### Requirement: Recruiter can include education records (up to 3)
The system MUST allow attaching education records to a candidate and MUST reject more than 3 education items.

#### Scenario: Successful candidate creation with 0 to 3 education records
- **WHEN** the recruiter submits a candidate with 0 to 3 valid education records
- **THEN** the system creates the candidate and associated education records

#### Scenario: Validation failure when providing more than 3 education records
- **WHEN** the recruiter submits a candidate with more than 3 education records
- **THEN** the system rejects the request and returns a validation error

### Requirement: Recruiter can include work experience records
The system MUST allow attaching work experience records to a candidate.

#### Scenario: Successful candidate creation with work experiences
- **WHEN** the recruiter submits a candidate with valid work experience records
- **THEN** the system creates the candidate and associated work experience records

### Requirement: Recruiter can optionally upload and associate a resume/CV
The system MUST support associating an uploaded resume/CV with a candidate, constrained to PDF or DOCX and a maximum size of 10MB.

#### Scenario: Successful resume upload and association
- **WHEN** the recruiter uploads a valid PDF/DOCX resume and submits the candidate with the returned resume metadata
- **THEN** the system stores the resume reference and associates it with the candidate

#### Scenario: Resume upload is rejected for invalid file type
- **WHEN** the recruiter attempts to upload a resume that is not PDF or DOCX
- **THEN** the system rejects the upload and returns a validation error

#### Scenario: Resume upload is rejected for oversized file
- **WHEN** the recruiter attempts to upload a resume larger than 10MB
- **THEN** the system rejects the upload and returns a validation error

### Requirement: System provides user-friendly error handling for server/network failures
The system MUST provide an understandable error message to the recruiter when candidate creation fails due to server or network issues.

#### Scenario: Server error during candidate creation
- **WHEN** the candidate creation request fails with an internal server error
- **THEN** the system displays a user-friendly error message and preserves the entered form data where possible

