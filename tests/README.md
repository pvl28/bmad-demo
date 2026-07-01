# Test Framework

## Overview

This workspace uses Playwright for browser-driven end-to-end coverage of the Sauce Demo target. The suite is organized around reusable fixtures, lightweight helpers, and faker-backed factories.

## Structure

- `tests/e2e/` active end-to-end suites
- `tests/e2e/atdd/` red-phase ATDD scaffolds kept under `test.skip()`
- `tests/support/fixtures/` shared fixture composition and test helpers
- `tests/support/factories/` faker-backed test data generators
- `tests/support/helpers/` utility functions used by assertions and parsing
- `tests/support/page-objects/` reserved for future page abstractions if the suite grows large enough to justify them

## Setup

1. Copy `.env.example` to `.env` if you want to override defaults.
2. Run `npm install`.
3. Run `npm run test:e2e:list` to verify test discovery.
4. Run `npm run test:e2e` to execute the suite.

## Commands

- `npm run test:e2e` run the full suite
- `npm run test:e2e:headed` run in headed mode
- `npm run test:e2e:debug` debug interactively
- `npm run test:e2e:list` list all discovered tests
- `npm run test:e2e:ui` open Playwright UI mode
- `npm run test:e2e:report` open the last HTML report

## Architecture

The suite uses a support-layer entrypoint in `tests/support/fixtures/index.js`, which re-exports the canonical test fixture surface. `saucedemo.fixture.js` owns the current persona and login helpers. Factories generate checkout data and persona credentials, while helpers handle assertion-friendly parsing.

## Best Practices

- Prefer `data-test` selectors and user-facing roles over structural selectors.
- Keep tests isolated; every test should be runnable in any order.
- Keep red-phase ATDD scaffolds skipped until the developer explicitly activates a scenario.
- Prefer helper functions and fixtures over repeated setup code.
- Let Playwright capture traces, screenshots, and videos only when failures justify the artifact cost.

## CI

The Playwright config enables retries and constrains workers on CI. HTML and JUnit reporters are configured, so CI systems can archive human-readable and machine-readable results from `test-results/`.

## Troubleshooting

- If selectors start failing, confirm the target still exposes the expected `data-test` attributes.
- If base URL behavior changes, override `BASE_URL` via environment variables.
- If a runtime failure appears only on CI, inspect traces from the first retry and open the HTML report.
