import { test, expect } from '@playwright/test';

test('Verify About Us modal opens and closes', async ({ page }) => {
  await page.goto('https://www.demoblaze.com/');
  await page.getByRole('link', { name: 'About us' }).click();
  const modal = page.locator('#videoModal');
  await expect(modal).toBeVisible();
  await page.waitForTimeout(1000);
  const closeButton = modal.locator('button.btn.btn-secondary');
  await closeButton.click();
  await expect(modal).toBeHidden();
});
