import { test, expect } from '../support/fixtures/index.js';
import { extractLabelAmount, parseCurrency } from '../support/helpers/currency.js';

test.describe.configure({ mode: 'parallel' });

async function addCoreProducts(page) {
  await page.getByTestId('add-to-cart-sauce-labs-backpack').click();
  await page.getByTestId('add-to-cart-sauce-labs-bike-light').click();
}

async function completeCheckout(page, checkoutInfo) {
  await page.getByTestId('checkout').click();
  await page.getByTestId('firstName').fill(checkoutInfo.firstName);
  await page.getByTestId('lastName').fill(checkoutInfo.lastName);
  await page.getByTestId('postalCode').fill(checkoutInfo.postalCode);
  await page.getByTestId('continue').click();
}

test.describe('WEB-001 Sauce Demo core shopper suite', () => {
  test('[P0] standard user reaches inventory after login', async ({ loginAs, standardUser, page }) => {
    await loginAs(standardUser);

    await expect(page).toHaveURL(/inventory.html/);
    await expect(page.getByTestId('title')).toHaveText('Products');
    await expect(page.getByTestId('inventory-container')).toBeVisible();
  });

  test('[P0] cart badge updates when items are added', async ({ loginAs, standardUser, page }) => {
    await loginAs(standardUser);
    await addCoreProducts(page);

    await expect(page.getByTestId('shopping-cart-badge')).toHaveText('2');
  });

  test('[P0] standard user completes checkout and reaches confirmation', async ({ loginAs, standardUser, checkoutInfo, page }) => {
    await loginAs(standardUser);
    await page.getByTestId('add-to-cart-sauce-labs-backpack').click();
    await page.getByTestId('shopping-cart-link').click();
    await completeCheckout(page, checkoutInfo);
    await page.getByTestId('finish').click();

    await expect(page).toHaveURL(/checkout-complete.html/);
    await expect(page.getByText('Thank you for your order!')).toBeVisible();
  });

  test('[P0] locked-out user is denied access with visible error feedback', async ({ loginAs, lockedOutUser, page }) => {
    await loginAs(lockedOutUser);

    await expect(page).toHaveURL('/');
    await expect(page.getByTestId('error')).toContainText('locked out');
  });

  test('[P0] checkout totals remain internally consistent', async ({ loginAs, standardUser, checkoutInfo, page }) => {
    await loginAs(standardUser);
    await addCoreProducts(page);
    await page.getByTestId('shopping-cart-link').click();
    await completeCheckout(page, checkoutInfo);

    const itemPrices = await page.getByTestId('inventory-item-price').allTextContents();
    const itemTotal = itemPrices.reduce((sum, value) => sum + parseCurrency(value), 0);
    const subtotal = extractLabelAmount(await page.getByTestId('subtotal-label').textContent());
    const tax = extractLabelAmount(await page.getByTestId('tax-label').textContent());
    const total = extractLabelAmount(await page.getByTestId('total-label').textContent());

    expect(subtotal).toBeCloseTo(itemTotal, 2);
    expect(total).toBeCloseTo(subtotal + tax, 2);
  });

  test('[P1] inventory sorting changes the visible product order', async ({ loginAs, standardUser, page }) => {
    await loginAs(standardUser);

    const initialOrder = await page.getByTestId('inventory-item-name').allTextContents();
    await page.getByTestId('product-sort-container').selectOption('lohi');
    const lowToHighOrder = await page.getByTestId('inventory-item-name').allTextContents();

    expect(lowToHighOrder).not.toEqual(initialOrder);
    await expect(page.getByTestId('inventory-item-price').first()).toHaveText('$7.99');
  });

  test('[P1] product detail page preserves item identity and cart action', async ({ loginAs, standardUser, page }) => {
    await loginAs(standardUser);
    await page.getByTestId('item-4-title-link').click();

    await expect(page.getByTestId('inventory-item-name')).toHaveText('Sauce Labs Backpack');
    await page.getByTestId('add-to-cart').click();
    await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');
  });
});