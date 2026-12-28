import { test, expect } from '@playwright/test';

test.use({ launchOptions: { executablePath: process.env.CHROMIUM_PATH } });

test('all exported pages load and link to each other', async ({ page }) => {
  const root = 'http://127.0.0.1:4173/SE-Lab-Product/';
  const errors = [];
  page.on('response', response => {
    if (response.status() >= 400) errors.push(response.url());
  });
  await page.goto(root);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(/25 minutes/);
  await page.getByRole('link', { name: 'Features' }).click();
  await expect(page.getByText('Quiet reminders')).toBeVisible();
  await page.reload();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Features');
  await page.getByRole('link', { name: 'Sample session', exact: true }).click();
  await expect(page.getByText('09:25 — Take a break')).toBeVisible();
  await page.goto(root + 'session/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(/writing session/);
  await page.getByRole('link', { name: 'Interval' }).click();
  await expect(page).toHaveURL(root);
  expect(errors).toEqual([]);
});
