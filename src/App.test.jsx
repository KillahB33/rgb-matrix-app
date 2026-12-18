// @vitest-environment jsdom

import { render, screen } from '@testing-library/react';
import { expect, test, vi } from 'vitest';
import App from './App';

vi.mock('axios', () => ({
  default: {
    get: vi.fn().mockResolvedValue({ data: [] }),
    post: vi.fn().mockResolvedValue({}),
  },
}));

test('renders the RGB matrix image app', () => {
  render(<App />);
  expect(screen.getByText('RGB Matrix Image App')).toBeTruthy();
  expect(screen.getByText('File Upload')).toBeTruthy();
});
