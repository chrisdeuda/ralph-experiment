import { test, expect } from '@playwright/test';

test.describe('Calculator E2E Tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('renders with display showing 0', async ({ page }) => {
    const result = page.locator('.result');
    await expect(result).toHaveText('0');
  });

  test('clicking digits updates display', async ({ page }) => {
    await page.getByRole('button', { name: '5' }).click();
    await expect(page.locator('.result')).toHaveText('5');

    await page.getByRole('button', { name: '3' }).click();
    await expect(page.locator('.result')).toHaveText('53');
  });

  test('basic calculation works (2+3=5)', async ({ page }) => {
    await page.getByRole('button', { name: '2' }).click();
    await page.getByRole('button', { name: '+', exact: true }).click();
    await page.getByRole('button', { name: '3' }).click();
    await page.getByRole('button', { name: '=' }).click();

    // Check both expression and result
    await expect(page.locator('.expression')).toHaveText('2+3');
    await expect(page.locator('.result')).toHaveText('5');
  });
});
