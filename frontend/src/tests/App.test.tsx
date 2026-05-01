import React from 'react';
import { render, screen } from '@testing-library/react';
import App from '../App';

test('renders recruiter dashboard by default', () => {
  render(<App />);
  expect(screen.getByText(/recruiter dashboard/i)).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /add candidate/i })).toBeInTheDocument();
});
