
import { expect, test } from '@playwright/test';

test('should display the Secure Storage Demo home page', async ({
  page,
}) => {
  await page.goto('/');

  await expect(
    page.getByText('Secure Storage Demo', { exact: true })
  ).toBeVisible();

  await expect(
    page.getByText('Theme Preference', { exact: true })
  ).toBeVisible();

  await expect(
    page.getByText('Demo Session', { exact: true })
  ).toBeVisible();

  await expect(
    page.getByText('Storage Status', { exact: true })
  ).toBeVisible();
});

test('should display the default logged-out session state', async ({
  page,
}) => {
  await page.goto('/');

  await expect(page.getByText('Session status:')).toBeVisible();

  await expect(
    page.getByRole('button', { name: 'Start Demo Session' })
  ).toBeVisible();
});

test('should allow the user to change the theme', async ({ page }) => {
  await page.goto('/');

  const darkThemeButton = page.getByRole('button', {
    name: 'Save Dark Theme',
  });

  // Wait until saved preferences finish loading
  await expect(darkThemeButton).toBeEnabled({ timeout: 15000 });

  await darkThemeButton.click();

  await expect(
    page.getByText('dark theme preference saved.')
  ).toBeVisible();
});
