import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { CreateCandidatePage } from './CreateCandidatePage';

jest.mock('../api/candidateApi', () => ({
  createCandidate: jest.fn(),
}));

import { createCandidate } from '../api/candidateApi';

describe('CreateCandidatePage', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should_disable_submit_when_required_fields_are_missing', async () => {
    render(<CreateCandidatePage onCancel={() => undefined} onSuccess={() => undefined} />);

    const submit = screen.getByRole('button', { name: /create candidate/i });
    expect(submit).toBeDisabled();

    await userEvent.type(screen.getByLabelText(/first name/i), 'John');
    await userEvent.type(screen.getByLabelText(/last name/i), 'Doe');
    expect(submit).toBeDisabled();
  });

  it('should_allow_add_and_remove_education_items', async () => {
    render(<CreateCandidatePage onCancel={() => undefined} onSuccess={() => undefined} />);

    const addEducation = screen.getByRole('button', { name: /add education/i });
    await userEvent.click(addEducation);
    await userEvent.click(addEducation);

    expect(screen.getAllByRole('button', { name: /remove/i }).length).toBe(2);

    await userEvent.click(screen.getAllByRole('button', { name: /remove/i })[0]);
    expect(screen.getAllByRole('button', { name: /remove/i }).length).toBe(1);
  });

  it('should_disable_add_education_when_three_items_exist', async () => {
    render(<CreateCandidatePage onCancel={() => undefined} onSuccess={() => undefined} />);

    const addEducation = screen.getByRole('button', { name: /add education/i });
    await userEvent.click(addEducation);
    await userEvent.click(addEducation);
    await userEvent.click(addEducation);

    expect(addEducation).toBeDisabled();
  });

  it('should_call_api_and_navigate_on_success', async () => {
    (createCandidate as jest.Mock).mockResolvedValue({
      id: 123,
      firstName: 'John',
      lastName: 'Doe',
      email: 'john.doe@example.com',
      phone: null,
      address: null,
    });

    const onSuccess = jest.fn();
    render(<CreateCandidatePage onCancel={() => undefined} onSuccess={onSuccess} />);

    await userEvent.type(screen.getByLabelText(/first name/i), 'John');
    await userEvent.type(screen.getByLabelText(/last name/i), 'Doe');
    await userEvent.type(screen.getByLabelText(/^email/i), 'john.doe@example.com');

    const submit = screen.getByRole('button', { name: /create candidate/i });
    expect(submit).not.toBeDisabled();

    await userEvent.click(submit);

    expect(createCandidate).toHaveBeenCalledTimes(1);
    await waitFor(() => {
      expect(onSuccess).toHaveBeenCalledWith(123);
    });
  });
});

