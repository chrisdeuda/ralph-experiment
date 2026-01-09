import { test, expect } from '@playwright/test';

test.describe('Calculator E2E Tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('renders with display showing 0', async ({ page }) => {
    const display = page.locator('.display');
    await expect(display).toHaveText('0');
  });

  test('clicking digits updates display', async ({ page }) => {
    await page.getByRole('button', { name: '5' }).click();
    await expect(page.locator('.display')).toHaveText('5');

    await page.getByRole('button', { name: '3' }).click();
    await expect(page.locator('.display')).toHaveText('53');
  });

  // Skip until operations are implemented (tracked in PRD "Remaining Features")
  test.skip('basic calculation works (2+3=5)', async ({ page }) => {
    await page.getByRole('button', { name: '2' }).click();
    await page.getByRole('button', { name: '+', exact: true }).click();
    await page.getByRole('button', { name: '3' }).click();
    await page.getByRole('button', { name: '=' }).click();

    await expect(page.locator('.display')).toHaveText('5');
  });
});
