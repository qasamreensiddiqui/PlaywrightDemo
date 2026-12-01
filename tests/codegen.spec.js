//npx playwright codegen --channel chrome -o tests/basic.spec.js https://www.naukri.com/
import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.naukri.com/');
  await page.getByRole('link', { name: 'Login' }).click();
  await page.locator('.drawer-overlay').click();
  await page.getByRole('link', { name: 'IT jobs' }).click();
  await page.getByRole('link', { name: 'DevOps Engineer Jobs' }).click();
  const page1Promise = page.waitForEvent('popup');
  await page.getByRole('link', { name: 'Devops Engineer' }).nth(1).click();
  const page1 = await page1Promise;
  const page2Promise = page1.waitForEvent('popup');
  await page1.getByRole('button', { name: 'Continue with Google' }).click();
  const page2 = await page2Promise;
  await page2.getByRole('textbox', { name: 'Email or phone' }).click();
  await page2.getByRole('button', { name: 'Create account' }).click();
});