import { test, expect } from '@playwright/test';
test('Login Page', async ({ page }) => {

    const url = 'https://opensource-demo.orangehrmlive.com/';

    await page.goto(url);

    await expect(page).toHaveTitle(/OrangeHRM/);
});