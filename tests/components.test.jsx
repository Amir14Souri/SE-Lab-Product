// @vitest-environment jsdom
import React from 'react';
import { render, screen, cleanup } from '@testing-library/react';
import { afterEach, expect, test } from 'vitest';
import { Navigation, FeatureCard } from '../app/components';

afterEach(cleanup);

test('navigation links to the overview, features and sample session', () => {
  render(<Navigation />);
  expect(screen.getAllByRole('link').map(link => link.getAttribute('href'))).toEqual([
    '/', '/features', '/session',
  ]);
});

test('feature card displays its title and description', () => {
  render(<FeatureCard title="Quiet reminders">One chime per interval.</FeatureCard>);
  expect(screen.getByRole('heading').textContent).toBe('Quiet reminders');
  expect(screen.getByRole('article').textContent).toContain('One chime per interval.');
});
