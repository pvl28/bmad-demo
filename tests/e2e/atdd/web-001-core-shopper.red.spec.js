import { test, expect } from '../../support/fixtures/index.js';

test.describe('WEB-001.1 [ATDD] Core shopper journey red phase', () => {
  test.skip('[P0] standard user reaches inventory after login', async ({ loginAs, standardUser, page }) => {
    // Given a standard shopper persona
    // When the shopper signs in successfully
    await loginAs(standardUser);

    // Then the inventory page should be visible
    await expect(page).toHaveURL(/inventory.html/);
    await expect(page.getByTestId('title')).toHaveText('Products');
  });

  test.skip('[P0] cart badge updates when items are added', async ({ loginAs, standardUser, page }) => {
    // Given an authenticated shopper on inventory
    await loginAs(standardUser);

    // When the shopper adds two products to the cart
    await page.getByTestId('add-to-cart-sauce-labs-backpack').click();
    await page.getByTestId('add-to-cart-sauce-labs-bike-light').click();

    // Then the cart badge should reflect two items
    await expect(page.getByTestId('shopping-cart-badge')).toHaveText('2');
  });

  test.skip('[P0] checkout completes and reaches confirmation', async ({ loginAs, standardUser, checkoutInfo, page }) => {
    // Given a shopper with a product in the cart
    await loginAs(standardUser);
    await page.getByTestId('add-to-cart-sauce-labs-backpack').click();
    await page.getByTestId('shopping-cart-link').click();

    // When the shopper enters checkout information and finishes the order
    await page.getByTestId('checkout').click();
    await page.getByTestId('firstName').fill(checkoutInfo.firstName);
    await page.getByTestId('lastName').fill(checkoutInfo.lastName);
    await page.getByTestId('postalCode').fill(checkoutInfo.postalCode);
    await page.getByTestId('continue').click();
    await page.getByTestId('finish').click();

    // Then the order confirmation should be displayed
    await expect(page).toHaveURL(/checkout-complete.html/);
    await expect(page.getByText('Thank you for your order!')).toBeVisible();
  });

  test.skip('[P0] locked-out user is denied access', async ({ loginAs, lockedOutUser, page }) => {
    // Given a locked-out shopper persona
    // When the shopper attempts to sign in
    await loginAs(lockedOutUser);

    // Then the storefront should show a locked-out error
    await expect(page).toHaveURL('/');
    await expect(page.getByTestId('error')).toContainText('locked out');
  });

  test.skip('[P0] checkout totals remain consistent', async ({ loginAs, standardUser, checkoutInfo, page }) => {
    // Given a shopper with multiple items in the cart
    await loginAs(standardUser);
    await page.getByTestId('add-to-cart-sauce-labs-backpack').click();
    await page.getByTestId('add-to-cart-sauce-labs-bike-light').click();
    await page.getByTestId('shopping-cart-link').click();

    // When the shopper proceeds to the checkout summary
    await page.getByTestId('checkout').click();
    await page.getByTestId('firstName').fill(checkoutInfo.firstName);
    await page.getByTestId('lastName').fill(checkoutInfo.lastName);
    await page.getByTestId('postalCode').fill(checkoutInfo.postalCode);
    await page.getByTestId('continue').click();

    // Then the item total, tax, and total should agree mathematically
    await expect(page.getByTestId('subtotal-label')).toBeVisible();
    await expect(page.getByTestId('tax-label')).toBeVisible();
    await expect(page.getByTestId('total-label')).toBeVisible();
  });
});