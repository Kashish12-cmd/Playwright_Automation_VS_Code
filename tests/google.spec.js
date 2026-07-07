import { test, expect } from '@playwright/test';

test('Verify Google title', async ({ page }) => {

  // Google open karo
  await page.goto('https://www.google.com');

  // Title verify karo
  await expect(page).toHaveTitle(/Google/);

});