import { test, expect } from '../support/fixtures/index.js';

test.describe.configure({ mode: 'parallel' });

async function openSideMenu(page) {
  await page.getByRole('button', { name: 'Open Menu' }).click();
  await expect(page.getByTestId('logout-sidebar-link')).toBeVisible();
}

test.describe('WEB-001 Sauce Demo session and navigation suite', () => {
  test('[P1] removing an item updates badge and cart contents', async ({ loginAs, standardUser, page }) => {
    await loginAs(standardUser);
    await page.getByTestId('add-to-cart-sauce-labs-backpack').click();
    await page.getByTestId('shopping-cart-link').click();

    await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');
    await page.getByTestId('remove-sauce-labs-backpack').click();

    await expect(page.getByTestId('shopping-cart-badge')).toHaveCount(0);
    await expect(page.getByTestId('inventory-item')).toHaveCount(0);
  });

  test('[P1] logout returns the user to an unauthenticated state', async ({ loginAs, standardUser, page }) => {
    await loginAs(standardUser);
    await openSideMenu(page);
    await page.getByTestId('logout-sidebar-link').click();

    await expect(page).toHaveURL('/');
    await expect(page.getByTestId('login-button')).toBeVisible();

    await page.goto('/inventory.html');
    await expect(page).toHaveURL('/');
    await expect(page.getByTestId('username')).toBeVisible();
  });

  test('[P1] reset app state clears the cart badge', async ({ loginAs, standardUser, page }) => {
    await loginAs(standardUser);
    await page.getByTestId('add-to-cart-sauce-labs-backpack').click();
    await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');

    await openSideMenu(page);
    await page.getByTestId('reset-sidebar-link').click();

    await expect(page.getByTestId('shopping-cart-badge')).toHaveCount(0);
  });

  test('[P1] checkout information step validates required fields', async ({ loginAs, standardUser, page }) => {
    await loginAs(standardUser);
    await page.getByTestId('add-to-cart-sauce-labs-backpack').click();
    await page.getByTestId('shopping-cart-link').click();
    await page.getByTestId('checkout').click();
    await page.getByTestId('continue').click();

    await expect(page.getByTestId('error')).toContainText('First Name is required');
  });
});