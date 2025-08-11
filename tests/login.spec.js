const { test, expect } = require('@playwright/test');
 
test('Login to rahulshettyacademy and verify dashboard', async ({ page }) => {
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
 
  // Fill in username and password
  await page.fill('#username', 'rahulshettyacademy');
  await page.fill('#password', 'learning');
 
  // Click the sign in button
  await page.click('#signInBtn');
 
  // Wait for navigation or dashboard element
  await page.waitForSelector(".btn.btn-info"); // Dashboard or next page indicator
 
  // Assert that the user is logged in by checking for a dashboard element
  await expect(page.locator('.btn.btn-info')).toBeVisible();
});
 