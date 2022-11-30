import React from 'react';
import { render, screen } from '@testing-library/react';
import SingIn from './SingIn';

test('renders learn react link', () => {
  render(<SingIn />);
  const linkElement = screen.getByText(/learn react/i);
  expect(linkElement).toBeInTheDocument();
});
