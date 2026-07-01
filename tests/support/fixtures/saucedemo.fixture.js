import { test as base, expect } from '@playwright/test';
import { createCheckoutInfo, getSauceDemoUser } from '../factories/checkout-info.factory.js';

export const test = base.extend({
  standardUser: async ({}, use) => {
    await use(getSauceDemoUser('standard'));
  },

  lockedOutUser: async ({}, use) => {
    await use(getSauceDemoUser('lockedOut'));
  },

  checkoutInfo: async ({}, use) => {
    await use(createCheckoutInfo());
  },

  loginAs: async ({ page }, use) => {
    await use(async (user) => {
      await page.goto('/');
      await page.getByTestId('username').fill(user.username);
      await page.getByTestId('password').fill(user.password);
      await page.getByRole('button', { name: 'Login' }).click();
    });
  }
});

export { expect };