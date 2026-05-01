## 1. Backend: Candidate creation API

- [x] 1.1 Add/confirm request validation for candidate creation (required fields, max lengths, phone format, email format, max 3 educations) aligned with `docs/data-model.md` and `docs/api-spec.yml`
- [x] 1.2 Implement candidate creation service using Prisma transaction (Candidate + Education + WorkExperience + optional Resume reference)
- [x] 1.3 Implement controller/route for `POST /candidates` matching the OpenAPI request/response shapes
- [x] 1.4 Implement duplicate email handling (return 400 with a user-safe message)
- [x] 1.5 Add Jest unit tests for validation rules and edge cases
- [x] 1.6 Add Jest integration/controller tests for `POST /candidates` (201, 400 validation, 400 duplicate, 500)

## 2. Backend: Resume upload integration (if required for UX)

- [x] 2.1 Confirm `/upload` behavior matches `docs/api-spec.yml` (PDF/DOCX, max 10MB) and define how the returned `filePath`/`fileType` maps to resume persistence
- [x] 2.2 Add tests for upload constraints and error handling (if upload is part of the backend scope)

## 3. Frontend: UI entry point and form

- [x] 3.1 Add a visible “Add Candidate” CTA on the recruiter dashboard that navigates to the candidate creation page
- [x] 3.2 Implement candidate creation form UI (personal data, education list, work experience list, optional CV upload)
- [x] 3.3 Implement client-side validation mirroring the documented rules (required fields, formats, max lengths, education count)
- [x] 3.4 Implement API integration to create candidate (and upload CV if two-step), with loading state and error handling
- [x] 3.5 Show success confirmation and define post-success navigation behavior (e.g., to candidate list/details)

## 4. Frontend: Tests

- [x] 4.1 Add unit/component tests for form validation and dynamic list behavior (add/remove education and work experiences)
- [x] 4.2 Add Cypress E2E test: navigate from dashboard → create candidate successfully → see confirmation
- [x] 4.3 Add Cypress E2E test: server/network error shows user-friendly message and preserves input where possible

## 5. Documentation alignment

- [x] 5.1 Verify implementation matches `docs/api-spec.yml`; update the spec only if mismatches are discovered
- [x] 5.2 If any domain rules are clarified during implementation, update `docs/data-model.md` accordingly (only if the story explicitly requires documenting changes)
