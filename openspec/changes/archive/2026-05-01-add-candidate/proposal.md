## Why

Recruiters need a fast, reliable way to register candidates in the ATS with validated data and an optional CV upload so they can manage the recruitment pipeline without manual tracking or inconsistent data entry.

## What Changes

- Add an “Add Candidate” entry point from the recruiter dashboard and a dedicated candidate creation form.
- Support creating a candidate with personal details plus up to 3 education records and multiple work experiences.
- Support optional resume/CV upload (PDF/DOCX, max 10MB) during candidate creation (either direct or two-step via the existing upload API).
- Enforce validation rules aligned with the documented domain model (required fields, formats, max lengths, uniqueness).
- Provide clear success feedback and user-friendly error handling for validation failures and server/network errors.

## Capabilities

### New Capabilities
- `candidate-create`: Create a candidate with education, work experiences, and optional resume upload, including validation, success confirmation, and error handling.

### Modified Capabilities
- (none)

## Impact

- **APIs**: Uses existing endpoints in `docs/api-spec.yml` (`POST /candidates`, optionally `POST /upload`). If the implementation reveals mismatches, the OpenAPI spec must be updated to remain the contract.
- **Data model / persistence**: Persists `Candidate`, `Education`, `WorkExperience`, `Resume` per `docs/data-model.md` and the Prisma schema/migrations.
- **Frontend**: New dashboard entry point + form UI; client-side validation and UX feedback.
- **Backend**: Candidate creation orchestration, validation, and transactional persistence; file upload integration if required.
- **Testing**: Backend (Jest) and frontend (Jest + Cypress) coverage for happy paths and error cases.
