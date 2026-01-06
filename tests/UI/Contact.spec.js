import { test, expect } from '@playwright/test';

test('contact', async ({ page }) => {
  await page.goto('https://www.demoblaze.com/');
  await page.getByRole('link', { name: 'Contact' }).click();
  await page.locator('#recipient-email').click();
  await page.locator('#recipient-email').fill('jacobmotsweni18@gmail.com');
  await page.getByRole('textbox', { name: 'Contact Email: Contact Name:' }).click();
  await page.getByRole('textbox', { name: 'Contact Email: Contact Name:' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'Contact Email: Contact Name:' }).fill('J');
  await page.getByRole('textbox', { name: 'Contact Email: Contact Name:' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'Contact Email: Contact Name:' }).fill('Jacob');
  await page.getByRole('textbox', { name: 'Message:' }).click();
  await page.getByRole('textbox', { name: 'Message:' }).fill('hi');
  page.once('dialog', dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    dialog.dismiss().catch(() => {});
  });
  await page.getByRole('button', { name: 'Send message' }).click();
});