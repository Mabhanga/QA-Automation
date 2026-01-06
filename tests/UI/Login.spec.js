import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.demoblaze.com/');
  await page.getByRole('link', { name: 'Log in' }).click();
  await page.locator('#loginusername').click();
  await page.locator('#loginusername').fill('jacobmotsweni18@gmail.com');
  await page.locator('#loginpassword').click();
  await page.locator('#loginpassword').press('CapsLock');
  await page.locator('#loginpassword').fill('L');
  await page.locator('#loginpassword').press('CapsLock');
  await page.locator('#loginpassword').fill('Langa@24');
  await page.getByRole('button', { name: 'Log in' }).click();
  await page.getByRole('link', { name: 'Log out' }).click();
});

