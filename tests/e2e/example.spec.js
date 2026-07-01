import { test, expect } from '../support/fixtures/index.js';

test('[P1] example framework smoke confirms Sauce Demo login page loads', async ({ page }) => {
  // Given the public Sauce Demo login page
  await page.goto('/');

  // When the login form is rendered
  // Then the username, password, and login controls are visible
  await expect(page.getByTestId('username')).toBeVisible();
  await expect(page.getByTestId('password')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
});