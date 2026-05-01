import { useMemo, useState } from 'react';
import type {
  CreateCandidateRequest,
  CreateEducationRequest,
  CreateWorkExperienceRequest,
} from '../api/candidateApi';
import { createCandidate } from '../api/candidateApi';
import './createCandidate.css';

type ValidationErrors = Partial<Record<keyof CreateCandidateRequest, string>> & {
  educations?: string;
  workExperiences?: string;
  cv?: string;
};

const NAME_REGEX = /^[A-Za-zÀ-ÖØ-öø-ÿ]+$/u;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const SPANISH_PHONE_REGEX = /^(6|7|9)\d{8}$/;

function isValidDateTime(value: string): boolean {
  const d = new Date(value);
  return !Number.isNaN(d.getTime());
}

function validateCandidateForm(value: CreateCandidateRequest): ValidationErrors {
  const errors: ValidationErrors = {};

  const firstName = value.firstName.trim();
  const lastName = value.lastName.trim();
  const email = value.email.trim();
  const phone = value.phone?.trim();
  const address = value.address?.trim();

  if (!firstName) errors.firstName = 'First name is required';
  else if (firstName.length < 2 || firstName.length > 100 || !NAME_REGEX.test(firstName)) {
    errors.firstName = 'First name must be 2-100 characters and contain letters only';
  }

  if (!lastName) errors.lastName = 'Last name is required';
  else if (lastName.length < 2 || lastName.length > 100 || !NAME_REGEX.test(lastName)) {
    errors.lastName = 'Last name must be 2-100 characters and contain letters only';
  }

  if (!email) errors.email = 'Email is required';
  else if (email.length > 255 || !EMAIL_REGEX.test(email)) errors.email = 'Email must be a valid email';

  if (phone && (phone.length > 15 || !SPANISH_PHONE_REGEX.test(phone))) {
    errors.phone = 'Phone must match Spanish format (6|7|9)XXXXXXXX';
  }

  if (address && address.length > 100) {
    errors.address = 'Address must be at most 100 characters';
  }

  const educations = value.educations ?? [];
  if (educations.length > 3) errors.educations = 'Maximum of 3 education records allowed';
  for (let idx = 0; idx < educations.length; idx++) {
    const e = educations[idx];
    if (!e.institution.trim()) errors.educations = `Education #${idx + 1}: institution is required`;
    else if (e.institution.trim().length > 100) errors.educations = `Education #${idx + 1}: institution max length is 100`;

    if (!e.title.trim()) errors.educations = `Education #${idx + 1}: title is required`;
    else if (e.title.trim().length > 250) errors.educations = `Education #${idx + 1}: title max length is 250`;

    if (!e.startDate.trim() || !isValidDateTime(e.startDate)) errors.educations = `Education #${idx + 1}: startDate must be valid`;
    if (e.endDate && e.endDate.trim() && !isValidDateTime(e.endDate)) errors.educations = `Education #${idx + 1}: endDate must be valid`;
  }

  const workExperiences = value.workExperiences ?? [];
  for (let idx = 0; idx < workExperiences.length; idx++) {
    const w = workExperiences[idx];
    if (!w.company.trim()) errors.workExperiences = `Work experience #${idx + 1}: company is required`;
    else if (w.company.trim().length > 100) errors.workExperiences = `Work experience #${idx + 1}: company max length is 100`;

    if (!w.position.trim()) errors.workExperiences = `Work experience #${idx + 1}: position is required`;
    else if (w.position.trim().length > 100) errors.workExperiences = `Work experience #${idx + 1}: position max length is 100`;

    if (w.description && w.description.length > 200) errors.workExperiences = `Work experience #${idx + 1}: description max length is 200`;
    if (!w.startDate.trim() || !isValidDateTime(w.startDate)) errors.workExperiences = `Work experience #${idx + 1}: startDate must be valid`;
    if (w.endDate && w.endDate.trim() && !isValidDateTime(w.endDate)) errors.workExperiences = `Work experience #${idx + 1}: endDate must be valid`;
  }

  if (value.cv) {
    if (!value.cv.filePath.trim()) errors.cv = 'CV filePath is required';
    else if (value.cv.filePath.length > 500) errors.cv = 'CV filePath max length is 500';
    if (!value.cv.fileType.trim()) errors.cv = 'CV fileType is required';
    else if (value.cv.fileType.length > 50) errors.cv = 'CV fileType max length is 50';
  }

  return errors;
}

function emptyEducation(): CreateEducationRequest {
  return { institution: '', title: '', startDate: '', endDate: null };
}

function emptyWorkExperience(): CreateWorkExperienceRequest {
  return { company: '', position: '', description: null, startDate: '', endDate: null };
}

export function CreateCandidatePage(props: {
  onCancel: () => void;
  onSuccess: (candidateId: number) => void;
}) {
  const [form, setForm] = useState<CreateCandidateRequest>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    educations: [],
    workExperiences: [],
    cv: undefined,
  });

  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const errors = useMemo(() => validateCandidateForm(form), [form]);
  const hasErrors = Object.values(errors).some(Boolean);

  async function onSubmit(): Promise<void> {
    setSubmitError(null);
    const currentErrors = validateCandidateForm(form);
    if (Object.values(currentErrors).some(Boolean)) return;

    setIsSubmitting(true);
    try {
      const payload: CreateCandidateRequest = {
        firstName: form.firstName.trim(),
        lastName: form.lastName.trim(),
        email: form.email.trim(),
        phone: form.phone?.trim() ? form.phone.trim() : null,
        address: form.address?.trim() ? form.address.trim() : null,
        educations: form.educations?.length ? form.educations : undefined,
        workExperiences: form.workExperiences?.length ? form.workExperiences : undefined,
        cv: form.cv,
      };

      const created = await createCandidate(payload);
      props.onSuccess(created.id);
    } catch (e) {
      const message = e instanceof Error ? e.message : 'Server error';
      setSubmitError(message);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="CreateCandidate">
      <header className="CreateCandidate-header">
        <div>
          <h1 className="CreateCandidate-title">Add candidate</h1>
          <p className="CreateCandidate-subtitle">Create a candidate with validated data. Resume upload is optional.</p>
        </div>
        <button className="Button" type="button" onClick={props.onCancel} disabled={isSubmitting}>
          Back
        </button>
      </header>

      <section className="Card">
        <h2 className="Card-title">Personal details</h2>

        <div className="Grid">
          <label className="Field">
            <span className="Field-label">First name *</span>
            <input
              className="Input"
              value={form.firstName}
              onChange={(e) => setForm((p) => ({ ...p, firstName: e.target.value }))}
              maxLength={100}
            />
            {errors.firstName ? <span className="Field-error">{errors.firstName}</span> : null}
          </label>

          <label className="Field">
            <span className="Field-label">Last name *</span>
            <input
              className="Input"
              value={form.lastName}
              onChange={(e) => setForm((p) => ({ ...p, lastName: e.target.value }))}
              maxLength={100}
            />
            {errors.lastName ? <span className="Field-error">{errors.lastName}</span> : null}
          </label>

          <label className="Field">
            <span className="Field-label">Email *</span>
            <input
              className="Input"
              value={form.email}
              onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
              maxLength={255}
            />
            {errors.email ? <span className="Field-error">{errors.email}</span> : null}
          </label>

          <label className="Field">
            <span className="Field-label">Phone</span>
            <input
              className="Input"
              value={form.phone ?? ''}
              onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
              maxLength={15}
            />
            {errors.phone ? <span className="Field-error">{errors.phone}</span> : null}
          </label>

          <label className="Field Field--full">
            <span className="Field-label">Address</span>
            <input
              className="Input"
              value={form.address ?? ''}
              onChange={(e) => setForm((p) => ({ ...p, address: e.target.value }))}
              maxLength={100}
            />
            {errors.address ? <span className="Field-error">{errors.address}</span> : null}
          </label>
        </div>
      </section>

      <section className="Card">
        <div className="SectionHeader">
          <h2 className="Card-title">Education (max 3)</h2>
          <button
            className="Button"
            type="button"
            disabled={isSubmitting || (form.educations?.length ?? 0) >= 3}
            onClick={() => setForm((p) => ({ ...p, educations: [...(p.educations ?? []), emptyEducation()] }))}
          >
            Add education
          </button>
        </div>

        {errors.educations ? <p className="InlineError">{errors.educations}</p> : null}

        <div className="List">
          {(form.educations ?? []).map((e, idx) => (
            <div key={idx} className="ListItem">
              <div className="Grid">
                <label className="Field">
                  <span className="Field-label">Institution *</span>
                  <input
                    className="Input"
                    value={e.institution}
                    onChange={(ev) =>
                      setForm((p) => ({
                        ...p,
                        educations: (p.educations ?? []).map((x, i) => (i === idx ? { ...x, institution: ev.target.value } : x)),
                      }))
                    }
                    maxLength={100}
                  />
                </label>
                <label className="Field">
                  <span className="Field-label">Title *</span>
                  <input
                    className="Input"
                    value={e.title}
                    onChange={(ev) =>
                      setForm((p) => ({
                        ...p,
                        educations: (p.educations ?? []).map((x, i) => (i === idx ? { ...x, title: ev.target.value } : x)),
                      }))
                    }
                    maxLength={250}
                  />
                </label>
                <label className="Field">
                  <span className="Field-label">Start date (ISO) *</span>
                  <input
                    className="Input"
                    placeholder="2020-01-01T00:00:00.000Z"
                    value={e.startDate}
                    onChange={(ev) =>
                      setForm((p) => ({
                        ...p,
                        educations: (p.educations ?? []).map((x, i) => (i === idx ? { ...x, startDate: ev.target.value } : x)),
                      }))
                    }
                  />
                </label>
                <label className="Field">
                  <span className="Field-label">End date (ISO)</span>
                  <input
                    className="Input"
                    placeholder="2024-01-01T00:00:00.000Z"
                    value={e.endDate ?? ''}
                    onChange={(ev) =>
                      setForm((p) => ({
                        ...p,
                        educations: (p.educations ?? []).map((x, i) => (i === idx ? { ...x, endDate: ev.target.value } : x)),
                      }))
                    }
                  />
                </label>
              </div>

              <div className="Row Row--right">
                <button
                  className="Button"
                  type="button"
                  onClick={() =>
                    setForm((p) => ({ ...p, educations: (p.educations ?? []).filter((_, i) => i !== idx) }))
                  }
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="Card">
        <div className="SectionHeader">
          <h2 className="Card-title">Work experience</h2>
          <button
            className="Button"
            type="button"
            disabled={isSubmitting}
            onClick={() => setForm((p) => ({ ...p, workExperiences: [...(p.workExperiences ?? []), emptyWorkExperience()] }))}
          >
            Add work experience
          </button>
        </div>

        {errors.workExperiences ? <p className="InlineError">{errors.workExperiences}</p> : null}

        <div className="List">
          {(form.workExperiences ?? []).map((w, idx) => (
            <div key={idx} className="ListItem">
              <div className="Grid">
                <label className="Field">
                  <span className="Field-label">Company *</span>
                  <input
                    className="Input"
                    value={w.company}
                    onChange={(ev) =>
                      setForm((p) => ({
                        ...p,
                        workExperiences: (p.workExperiences ?? []).map((x, i) => (i === idx ? { ...x, company: ev.target.value } : x)),
                      }))
                    }
                    maxLength={100}
                  />
                </label>
                <label className="Field">
                  <span className="Field-label">Position *</span>
                  <input
                    className="Input"
                    value={w.position}
                    onChange={(ev) =>
                      setForm((p) => ({
                        ...p,
                        workExperiences: (p.workExperiences ?? []).map((x, i) => (i === idx ? { ...x, position: ev.target.value } : x)),
                      }))
                    }
                    maxLength={100}
                  />
                </label>
                <label className="Field Field--full">
                  <span className="Field-label">Description</span>
                  <input
                    className="Input"
                    value={w.description ?? ''}
                    onChange={(ev) =>
                      setForm((p) => ({
                        ...p,
                        workExperiences: (p.workExperiences ?? []).map((x, i) => (i === idx ? { ...x, description: ev.target.value } : x)),
                      }))
                    }
                    maxLength={200}
                  />
                </label>
                <label className="Field">
                  <span className="Field-label">Start date (ISO) *</span>
                  <input
                    className="Input"
                    placeholder="2020-01-01T00:00:00.000Z"
                    value={w.startDate}
                    onChange={(ev) =>
                      setForm((p) => ({
                        ...p,
                        workExperiences: (p.workExperiences ?? []).map((x, i) => (i === idx ? { ...x, startDate: ev.target.value } : x)),
                      }))
                    }
                  />
                </label>
                <label className="Field">
                  <span className="Field-label">End date (ISO)</span>
                  <input
                    className="Input"
                    placeholder="2024-01-01T00:00:00.000Z"
                    value={w.endDate ?? ''}
                    onChange={(ev) =>
                      setForm((p) => ({
                        ...p,
                        workExperiences: (p.workExperiences ?? []).map((x, i) => (i === idx ? { ...x, endDate: ev.target.value } : x)),
                      }))
                    }
                  />
                </label>
              </div>

              <div className="Row Row--right">
                <button
                  className="Button"
                  type="button"
                  onClick={() =>
                    setForm((p) => ({ ...p, workExperiences: (p.workExperiences ?? []).filter((_, i) => i !== idx) }))
                  }
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="Card">
        <h2 className="Card-title">Resume metadata (optional)</h2>
        <p className="Card-hint">
          If you already uploaded the file elsewhere, you can provide the returned <code>filePath</code> and <code>fileType</code>.
        </p>

        {errors.cv ? <p className="InlineError">{errors.cv}</p> : null}

        <div className="Grid">
          <label className="Field">
            <span className="Field-label">filePath</span>
            <input
              className="Input"
              value={form.cv?.filePath ?? ''}
              onChange={(e) =>
                setForm((p) => ({ ...p, cv: { filePath: e.target.value, fileType: p.cv?.fileType ?? '' } }))
              }
              maxLength={500}
            />
          </label>
          <label className="Field">
            <span className="Field-label">fileType</span>
            <input
              className="Input"
              value={form.cv?.fileType ?? ''}
              onChange={(e) =>
                setForm((p) => ({ ...p, cv: { filePath: p.cv?.filePath ?? '', fileType: e.target.value } }))
              }
              maxLength={50}
            />
          </label>
        </div>
      </section>

      {submitError ? (
        <section className="Card">
          <p className="InlineError">{submitError}</p>
        </section>
      ) : null}

      <footer className="Footer">
        <button className="Button" type="button" onClick={props.onCancel} disabled={isSubmitting}>
          Cancel
        </button>
        <button className="Button Button--primary" type="button" onClick={() => void onSubmit()} disabled={isSubmitting || hasErrors}>
          {isSubmitting ? 'Creating…' : 'Create candidate'}
        </button>
      </footer>
    </main>
  );
}

