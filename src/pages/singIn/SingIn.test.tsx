import React from 'react';
import { render, screen } from '@testing-library/react';
import AppImac from './SingIn';

test('renders learn react link', () => {
  render(<AppImac />);
  const linkElement = screen.getByText(/learn react/i);
  expect(linkElement).toBeInTheDocument();
});
