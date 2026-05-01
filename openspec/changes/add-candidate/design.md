## Context

The system is an ATS-style platform (LTI) with a React (CRA) frontend and a Node.js/TypeScript/Express backend using Prisma + PostgreSQL. The API contract is documented in `docs/api-spec.yml` and the domain/data model (entities, constraints, relationships) is documented in `docs/data-model.md`.

Candidate creation spans multiple concerns:
- UI entry point + form UX and validation feedback (frontend).
- Backend orchestration and validation aligned with the domain rules.
- Transactional persistence of `Candidate` plus related `Education`, `WorkExperience`, and optional `Resume`.
- Optional file upload (PDF/DOCX, max 10MB) via the existing upload endpoint contract.

Constraints:
- Keep all technical artifacts in English.
- Prefer small, incremental changes and TDD (backend Jest; frontend Jest + Cypress).
- Treat `docs/api-spec.yml` as the API contract; align implementation and update the spec only if mismatches are discovered.

## Goals / Non-Goals

**Goals:**
- Provide a clear dashboard entry point to create a candidate.
- Create a candidate record with personal data and related records (education, work experiences) in a single, consistent workflow.
- Enforce validation rules documented in `docs/data-model.md` (required fields, max lengths, email uniqueness, phone format, max 3 education items).
- Support optional CV upload (PDF/DOCX, max 10MB) integrated with candidate creation.
- Ensure reliable error handling and user feedback for validation and server/network failures.
- Keep database writes consistent via a transaction (candidate + relations).

**Non-Goals:**
- Editing/deleting candidates.
- Implementing autocomplete for education/experience (may be a follow-up story).
- Changing authentication/authorization behavior.
- Changing unrelated recruitment flow features (applications/interviews) beyond what’s needed for candidate creation.

## Decisions

- **Use existing REST contract as the source of truth**: Implement creation using `POST /candidates` as defined in `docs/api-spec.yml`. If file upload is required, use `POST /upload` (multipart) as the upload mechanism and store returned metadata (`filePath`, `fileType`) through the resume-related persistence model.
  - *Alternative considered*: introduce a new endpoint (rejected; would diverge from the documented contract).

- **Transactional persistence with Prisma**: Persist the candidate and related entities using a Prisma transaction to avoid partial writes when any validation/persistence step fails.
  - *Alternative considered*: sequential non-transactional writes (rejected; risks inconsistent state).

- **Validation split (client + server)**:
  - Client-side validation for immediate feedback (required fields, formats, max lengths, education count).
  - Server-side validation as the final gate (must enforce uniqueness, constraints, and reject invalid payloads regardless of client behavior).
  - *Alternative considered*: client-only validation (rejected; insecure/unreliable).

- **Uniqueness enforcement**: Treat candidate email uniqueness as both a business rule and a database constraint. Surface a user-friendly error when email is already taken.

- **File handling**: The upload endpoint persists the file and returns metadata. Candidate creation stores that metadata as the resume record. Enforce file type and size constraints at upload time and validate metadata constraints (max lengths) at persistence time.

## Risks / Trade-offs

- **[Risk] Contract drift between OpenAPI and implementation** → **Mitigation**: during implementation, validate request/response shapes against `docs/api-spec.yml`; update the spec only when necessary and keep changes explicit.
- **[Risk] File upload complexity on frontend** → **Mitigation**: keep a two-step flow (upload first, then create candidate with returned metadata) if a single-step flow is brittle; keep UX clear and handle rollback messaging on failures.
- **[Risk] Partial persistence without transactions** → **Mitigation**: enforce Prisma transaction boundaries for writes.
- **[Risk] Validation rule ambiguity (e.g., letters-only, date constraints)** → **Mitigation**: codify rules explicitly in backend validator with unit tests for edge cases; mirror minimal checks on frontend for UX.
