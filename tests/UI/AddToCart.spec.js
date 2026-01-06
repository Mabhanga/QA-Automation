import { test, expect } from '@playwright/test';

test('Place order flow works on Demoblaze', async ({ page }) => {
  // Go to homepage
  await page.goto('https://www.demoblaze.com/');

  // Click on a product
  await page.getByRole('link', { name: 'Samsung galaxy s7' }).click();

  // Handle alert when adding to cart
  page.once('dialog', dialog => dialog.dismiss());
  await page.getByRole('link', { name: 'Add to cart' }).click();

  // Go to cart
  await page.getByRole('link', { name: 'Cart', exact: true }).click();

  // Open the Place Order modal
  await page.getByRole('button', { name: 'Place Order' }).click();
  const modal = page.locator('#orderModal');
  await expect(modal).toBeVisible({ timeout: 5000 });

  // Fill out order form
  await modal.locator('input#name').fill('jay');
  await modal.locator('input#country').fill('South Africa');
  await modal.locator('input#city').fill('Pretoria');
  await modal.locator('input#card').fill('12345678910');
  await modal.locator('input#month').fill('11');
  await modal.locator('input#year').fill('2011');

  // Purchase
  await modal.getByRole('button', { name: 'Purchase' }).click();

  // Confirm success modal
  const okButton = page.getByRole('button', { name: 'OK' });
  await expect(okButton).toBeVisible({ timeout: 5000 });
  await okButton.click();

  // Close the "Place Order" modal (footer button only)
  const footerCloseBtn = modal.locator('.modal-footer button.btn.btn-secondary');
  if (await footerCloseBtn.isVisible()) {
    await footerCloseBtn.click();
  }

  // Ensure modal closed
  await modal.waitFor({ state: 'hidden', timeout: 8000 });
});
