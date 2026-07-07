import { test, expect } from '@playwright/test';

test('Open OrangeHRM Login Page', async ({ page }) => {
  await page.goto('https://opensource-demo.orangehrmlive.com/');
  await expect(page).toHaveTitle(/OrangeHRM/);
});