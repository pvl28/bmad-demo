# Story WEB-001.1: Core Shopper Journey

## Status

Approved

## Summary

As a shopper
I want to log in, browse inventory, manage my cart, and complete checkout
So that I can successfully place an order through the Sauce Demo storefront.

## Acceptance Criteria

1. A standard user can sign in with valid credentials and land on the inventory page.
2. A standard user can add products to the cart and see cart state update correctly.
3. A standard user can complete checkout and reach the order confirmation page.
4. A locked-out user is denied access with a visible error message.
5. Checkout summary totals remain internally consistent between item total, tax, and overall total.

## Constraints

- Target system is the public Sauce Demo site at `https://www.saucedemo.com/`.
- Tests should prefer stable `data-test` hooks where available.
- This story is synthesized from the approved epic-level test design because no standalone story file was provided.