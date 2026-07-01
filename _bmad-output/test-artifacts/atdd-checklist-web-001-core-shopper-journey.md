---
stepsCompleted:
  - 'step-01-preflight-and-context'
  - 'step-02-generation-mode'
  - 'step-03-test-strategy'
  - 'step-04-generate-tests'
  - 'step-05-validate-and-complete'
lastStep: 'step-05-validate-and-complete'
lastSaved: '2026-06-29'
workflowType: 'testarch-atdd'
storyId: 'WEB-001.1'
storyKey: 'web-001-core-shopper-journey'
storyFile: 'docs/stories/web-001-core-shopper-journey.md'
atddChecklistPath: '_bmad-output/test-artifacts/atdd-checklist-web-001-core-shopper-journey.md'
generatedTestFiles:
  - 'tests/e2e/atdd/web-001-core-shopper.red.spec.js'
inputDocuments:
  - 'docs/stories/web-001-core-shopper-journey.md'
  - '_bmad-output/test-artifacts/test-design-epic-web-001.md'
  - 'playwright.config.js'
  - 'package.json'
---

# ATDD Checklist - Story WEB-001.1: Core Shopper Journey

**Date:** 2026-06-29
**Author:** Pavel
**Primary Test Level:** E2E

---

## Story Summary

This story covers the core public Sauce Demo shopping path from authentication through checkout completion. The red-phase scaffolds focus on the five P0 scenarios from the approved epic-level test design and intentionally stay skipped until a developer activates them for a red-green-refactor cycle.

**As a** shopper  
**I want** to log in, manage my cart, and complete checkout  
**So that** I can place an order successfully.

---

## Acceptance Criteria

1. A standard user can sign in with valid credentials and land on the inventory page.
2. A standard user can add products to the cart and see cart state update correctly.
3. A standard user can complete checkout and reach the order confirmation page.
4. A locked-out user is denied access with a visible error message.
5. Checkout summary totals remain internally consistent between item total, tax, and overall total.

---

## Story Integration Metadata

- **Story ID:** `WEB-001.1`
- **Story Key:** `web-001-core-shopper-journey`
- **Story File:** `docs/stories/web-001-core-shopper-journey.md`
- **Checklist Path:** `_bmad-output/test-artifacts/atdd-checklist-web-001-core-shopper-journey.md`
- **Generated Test Files:** `tests/e2e/atdd/web-001-core-shopper.red.spec.js`

---

## Red-Phase Test Scaffolds Created

### E2E Tests (5 tests)

**File:** `tests/e2e/atdd/web-001-core-shopper.red.spec.js`

- **[P0] standard user reaches inventory after login**
  - **Status:** RED scaffold via `test.skip()`
  - **Expected failure reason after activation:** inventory route or title assertion would fail if login flow regresses
- **[P0] cart badge updates when items are added**
  - **Status:** RED scaffold via `test.skip()`
  - **Expected failure reason after activation:** add-to-cart or badge state would fail if inventory state is broken
- **[P0] checkout completes and reaches confirmation**
  - **Status:** RED scaffold via `test.skip()`
  - **Expected failure reason after activation:** checkout step transitions or confirmation would fail if the purchase journey regresses
- **[P0] locked-out user is denied access**
  - **Status:** RED scaffold via `test.skip()`
  - **Expected failure reason after activation:** auth gate would fail if locked-out handling is broken
- **[P0] checkout totals remain consistent**
  - **Status:** RED scaffold via `test.skip()`
  - **Expected failure reason after activation:** summary assertions would fail if total or tax calculations drift

### API Tests (0 tests)

No owned API surface was provided for Sauce Demo in this workspace, so API red-phase scaffolds are N/A.

### Component Tests (0 tests)

No component source code was provided in this workspace, so component red-phase scaffolds are N/A.

---

## Data Factories Created

### Checkout Info Factory

**File:** `tests/support/factories/checkout-info.factory.js`

**Exports:**

- `createCheckoutInfo(overrides)` - Generates realistic checkout names and postal codes with faker
- `getSauceDemoUser(kind)` - Returns deterministic demo credentials for supported personas

---

## Fixtures Created

### Sauce Demo Fixtures

**File:** `tests/support/fixtures/saucedemo.fixture.js`

**Fixtures:**

- `standardUser` - standard storefront persona
- `lockedOutUser` - negative-auth persona
- `checkoutInfo` - randomized checkout data
- `loginAs` - reusable login helper bound to the current page

---

## Mock Requirements

None for the current scope. The initial red phase targets the live public demo and does not introduce network mocking requirements.

---

## Required data-testid Attributes

The target application already exposes stable `data-test` hooks. Current scaffolds rely on these existing selectors:

- `username`
- `password`
- `login-button`
- `error`
- `shopping-cart-badge`
- `shopping-cart-link`
- `checkout`
- `firstName`
- `lastName`
- `postalCode`
- `continue`
- `finish`
- `subtotal-label`
- `tax-label`
- `total-label`

---

## Implementation Checklist

### Test: standard user reaches inventory after login

- [ ] Remove `test.skip()` for the active task
- [ ] Run the test alone and confirm it goes RED if the login path is broken
- [ ] Keep inventory title and route assertions intact
- [ ] Re-run after any auth-flow change

### Test: cart badge updates when items are added

- [ ] Remove `test.skip()` for the active task
- [ ] Confirm add-to-cart selectors stay stable
- [ ] Confirm cart badge updates to the expected item count
- [ ] Re-run after any inventory-page state change

### Test: checkout completes and reaches confirmation

- [ ] Remove `test.skip()` for the active task
- [ ] Confirm checkout information fields and finish action remain available
- [ ] Preserve confirmation page assertion
- [ ] Re-run after any checkout-flow change

### Test: locked-out user is denied access

- [ ] Remove `test.skip()` for the active task
- [ ] Preserve locked-out error assertion
- [ ] Re-run after any auth-state or route-guard change

### Test: checkout totals remain consistent

- [ ] Remove `test.skip()` for the active task
- [ ] Preserve subtotal, tax, and total assertions
- [ ] Re-run after any pricing or summary-layout change

---

## Running Tests

```bash
# Run all generated Playwright tests
npm run test:e2e

# Run the ATDD red-phase scaffold file only
npx playwright test tests/e2e/atdd/web-001-core-shopper.red.spec.js

# Run in headed mode
npm run test:e2e:headed

# Debug interactively
npm run test:e2e:debug

# List discovered tests
npm run test:e2e:list
```

---

## Red-Green-Refactor Workflow

### RED Phase (Complete) ✅

- Acceptance scaffolds are written and intentionally marked with `test.skip()`.
- Activation guidance is documented above.
- Checkout data generation and login fixtures are in place.

### GREEN Phase (Developer)

- Remove `test.skip()` only for the scenario being worked.
- Confirm the activated test fails for the intended reason if behavior regresses.
- Implement or preserve application behavior until the test passes.

### REFACTOR Phase

- Consolidate shared setup into fixtures or helper functions only when repetition becomes noisy.
- Keep selectors user-facing or `data-test` based.
- Preserve test independence and trace-on-retry behavior.