import React from 'react';
import { render, screen } from '@testing-library/react';
import GreenButton from './greenButton';

test('renders learn react link', () => {
  render(<GreenButton />);
  const linkElement = screen.getByText(/learn react/i);
  expect(linkElement).toBeInTheDocument();
});
