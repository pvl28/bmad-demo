---
workflowStatus: "completed"
totalSteps: 5
stepsCompleted:
  - "step-01-detect-mode"
  - "step-02-load-context"
  - "step-03-risk-and-testability"
  - "step-04-coverage-plan"
  - "step-05-generate-output"
lastStep: "step-05-generate-output"
nextStep: ""
lastSaved: "2026-06-29"
inputDocuments:
  - "_bmad/tea/config.yaml"
  - ".agents/skills/bmad-testarch-test-design/resources/knowledge/risk-governance.md"
  - ".agents/skills/bmad-testarch-test-design/resources/knowledge/probability-impact.md"
  - ".agents/skills/bmad-testarch-test-design/resources/knowledge/test-levels-framework.md"
  - ".agents/skills/bmad-testarch-test-design/resources/knowledge/test-priorities-matrix.md"
  - ".agents/skills/bmad-testarch-test-design/resources/knowledge/nfr-criteria.md"
  - "Observed UI behavior at https://www.saucedemo.com/"
---

# Test Design: Epic WEB-001 - Sauce Demo Storefront Core Shopper Journey

**Date:** 2026-06-29
**Author:** Pavel
**Status:** Draft

---

## Executive Summary

**Scope:** Epic-level test design for the public Sauce Demo storefront covering login, inventory discovery, cart management, checkout, and logout/reset behaviors.

**Observed product baseline:**

- Published personas are available on the login page, including `standard_user`, `locked_out_user`, `performance_glitch_user`, `error_user`, and `visual_user`.
- The happy path was verified end-to-end: login, browse inventory, add items, review cart, enter checkout information, verify order summary, and finish checkout.
- A negative-auth path was verified: `locked_out_user` is blocked with a visible error message.

**Risk Summary:**

- Total risks identified: 7
- High-priority risks (score >= 6): 4
- Critical categories: BUS, SEC, PERF, TECH

**Coverage Summary:**

- P0 scenarios: 5 (~12-18 hours)
- P1 scenarios: 6 (~10-16 hours)
- P2/P3 scenarios: 7 (~8-14 hours)
- **Total effort**: ~30-48 hours (~1-1.5 weeks)

---

## Not in Scope

| Item                                                       | Reasoning                                                                                            | Mitigation                                                                                         |
| ---------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| Browser support matrix beyond the default observed browser | The supplied target is a public URL, not a codebase with release-browser commitments.                | Add cross-browser projects once ownership and support policy are known.                            |
| Deep API contract validation                               | No owned API surface or source repository was supplied.                                              | Add protocol-level tests after backend endpoints or source access becomes available.               |
| Visual baseline approval testing                           | `visual_user` suggests visual variance, but no approved baselines or tolerance policy were provided. | Add snapshot governance after baseline owners define acceptance thresholds.                        |
| Production-like load certification                         | No environment ownership, SLOs, or traffic model were supplied.                                      | Restrict current plan to baseline smoke and scheduled trend checks with explicit thresholds later. |

---

## Risk Assessment

### High-Priority Risks (Score >= 6)

| Risk ID | Category | Description                                                                                             | Probability | Impact | Score | Mitigation                                                                                                     | Owner         | Timeline       |
| ------- | -------- | ------------------------------------------------------------------------------------------------------- | ----------- | ------ | ----- | -------------------------------------------------------------------------------------------------------------- | ------------- | -------------- |
| R-001   | BUS      | Checkout completion could fail after cart assembly, blocking the primary user journey.                  | 2           | 3      | 6     | Keep an end-to-end checkout P0 test in PR coverage; verify summary totals and completion confirmation.         | QA            | Before release |
| R-002   | SEC      | Access-state defects could allow protected page access or incorrect handling of locked-out users.       | 2           | 3      | 6     | Add P0 auth coverage for locked-out persona, direct-route access checks, and logout state reset.               | QA            | Before release |
| R-003   | TECH     | Cart state could desynchronize across inventory, cart, checkout, and reset flows.                       | 3           | 2      | 6     | Cover add/remove/reset transitions and badge updates with isolated tests.                                      | QA            | Before release |
| R-004   | PERF     | Inventory or checkout responsiveness could degrade for `performance_glitch_user` or similar slow paths. | 2           | 3      | 6     | Establish baseline browser timings and scheduled k6 or browser-performance checks once thresholds are defined. | QA + Platform | Pre-release    |

### Medium-Priority Risks (Score 3-4)

| Risk ID | Category | Description                                                                                             | Probability | Impact | Score | Mitigation                                                           | Owner |
| ------- | -------- | ------------------------------------------------------------------------------------------------------- | ----------- | ------ | ----- | -------------------------------------------------------------------- | ----- |
| R-005   | BUS      | Sorting or product-detail navigation could present incorrect inventory ordering or stale item metadata. | 2           | 2      | 4     | Cover sort order changes and detail-page consistency in P1 UI tests. | QA    |
| R-006   | DATA     | Order summary calculations or displayed taxes could drift from item totals.                             | 2           | 2      | 4     | Assert item total, tax, and grand total in summary coverage.         | QA    |

### Low-Priority Risks (Score 1-2)

| Risk ID | Category | Description                                                                                                         | Probability | Impact | Score | Action  |
| ------- | -------- | ------------------------------------------------------------------------------------------------------------------- | ----------- | ------ | ----- | ------- |
| R-007   | OPS      | External footer links or telemetry failures may create noisy console/network errors without blocking purchase flow. | 2           | 1      | 2     | Monitor |

### Risk Category Legend

- **TECH**: Technical or state-management failures
- **SEC**: Authentication, authorization, and exposure risks
- **PERF**: Responsiveness and performance degradation risks
- **DATA**: Totals, item state, and calculation integrity risks
- **BUS**: User-journey and business-flow failures
- **OPS**: Operational or telemetry noise risks

---

## NFR Planning

**Purpose:** Plan measurable non-functional validation without declaring final PASS or FAIL.

| NFR Category    | Requirement / Threshold                                                                                              | Risk Link    | Planned Validation                                                                                           | Evidence Needed                               |
| --------------- | -------------------------------------------------------------------------------------------------------------------- | ------------ | ------------------------------------------------------------------------------------------------------------ | --------------------------------------------- |
| Security        | Protected pages must reject unauthenticated or locked-out access. Timeout threshold UNKNOWN.                         | R-002        | UI auth coverage for locked-out and post-logout access; if code becomes available, add route/API checks.     | Playwright report, trace, screenshots         |
| Performance     | Inventory and checkout responsiveness threshold UNKNOWN.                                                             | R-004        | Browser timing smoke checks plus scheduled k6 baseline or hybrid checks once the traffic model is known.     | Timing report, k6 summary, trend dashboard    |
| Reliability     | Cart state and checkout completion must remain deterministic across page transitions. Retry/error threshold UNKNOWN. | R-001, R-003 | Repeated isolated checkout/cart tests, trace capture on failure, and nightly repetition for flake detection. | Playwright HTML report, trace artifacts       |
| Maintainability | Test suite should stay isolated, parallel-safe, and diagnosable. Coverage threshold UNKNOWN.                         | R-003, R-004 | Use auth state reuse carefully, isolate state per test or worker, and record traces on first retry.          | Config review, CI artifacts, coverage summary |

**Unknown thresholds:**

- Acceptable page-response and render thresholds for login, inventory, cart, and checkout are UNKNOWN.
- Session timeout and explicit auth-expiry expectations are UNKNOWN.
- Required browser support matrix is UNKNOWN.
- Required defect escape or pass-rate tolerances beyond workflow defaults are UNKNOWN.

---

## Entry Criteria

- [ ] Target environment is reachable and stable.
- [ ] Test personas remain available and documented.
- [ ] Product owner confirms WEB-001 scope and priority assumptions.
- [ ] Browser/device support policy is defined if cross-browser coverage is required.
- [ ] NFR thresholds are supplied if release gating will depend on them.

## Exit Criteria

- [ ] All P0 tests pass.
- [ ] All P1 failures are triaged with owner and disposition.
- [ ] No unresolved high-priority risk lacks a mitigation plan.
- [ ] Order-summary and checkout-completion assertions are green.
- [ ] Required NFR evidence exists for each in-scope category or remains explicitly waived pending threshold definition.

---

## Test Coverage Plan

**Note:** P0/P1/P2/P3 represent priority and risk, not execution timing.

### P0 (Critical)

**Criteria:** Blocks the core shopper journey, carries high risk, and has no safe workaround.

| Test ID         | Requirement                                                             | Test Level | Risk Link    | Notes                                                        |
| --------------- | ----------------------------------------------------------------------- | ---------- | ------------ | ------------------------------------------------------------ |
| WEB-001-E2E-001 | Standard user can log in and reach inventory.                           | E2E        | R-002        | Validate inventory title and protected-route entry success.  |
| WEB-001-E2E-002 | Standard user can add items to cart and see badge/count updates.        | E2E        | R-003        | Cover badge increment and cart contents.                     |
| WEB-001-E2E-003 | Standard user can complete checkout through confirmation page.          | E2E        | R-001        | Validate info entry, summary, finish, and confirmation text. |
| WEB-001-E2E-004 | Locked-out user is denied access with visible error feedback.           | E2E        | R-002        | Explicit negative-auth gate.                                 |
| WEB-001-E2E-005 | Order summary totals remain consistent with item total and tax display. | E2E        | R-001, R-006 | Assert item total, tax, and grand total.                     |

### P1 (High)

**Criteria:** Important and common workflows with medium to high user impact.

| Test ID         | Requirement                                                                        | Test Level | Risk Link    | Notes                                                              |
| --------------- | ---------------------------------------------------------------------------------- | ---------- | ------------ | ------------------------------------------------------------------ |
| WEB-001-E2E-006 | Inventory sorting changes ordering correctly.                                      | E2E        | R-005        | Cover at least A-Z and price low-high.                             |
| WEB-001-E2E-007 | Product detail navigation preserves item identity and add/remove actions.          | E2E        | R-005, R-003 | Validate consistency between listing and detail page.              |
| WEB-001-E2E-008 | Remove from cart updates badge, cart rows, and downstream checkout contents.       | E2E        | R-003        | Isolate state-reduction path.                                      |
| WEB-001-E2E-009 | Logout returns user to unauthenticated state and blocks protected back-navigation. | E2E        | R-002        | Include direct navigation check to inventory/cart after logout.    |
| WEB-001-E2E-010 | Reset App State clears cart/session state deterministically.                       | E2E        | R-003        | Use menu action with pre-seeded cart state.                        |
| WEB-001-E2E-011 | Checkout information step validates required fields.                               | E2E        | R-001        | Negative coverage for blank first name, last name, or postal code. |

### P2 (Medium)

**Criteria:** Secondary flows, lower-impact issues, or broader persona variance.

| Test ID         | Requirement                                                                                                   | Test Level | Risk Link    | Notes                                                                              |
| --------------- | ------------------------------------------------------------------------------------------------------------- | ---------- | ------------ | ---------------------------------------------------------------------------------- |
| WEB-001-E2E-012 | Footer links render and navigate without breaking app state.                                                  | E2E        | R-007        | Treat as confidence check, not release blocker.                                    |
| WEB-001-E2E-013 | Performance-oriented persona exposes noticeably slower but still usable inventory flow.                       | E2E        | R-004        | Add timing instrumentation instead of strict release block until thresholds exist. |
| WEB-001-E2E-014 | Error-oriented persona surfaces graceful failure handling if defects are intentionally simulated by the demo. | E2E        | R-001, R-003 | Exploratory automation candidate.                                                  |
| WEB-001-E2E-015 | Visual persona remains functionally correct under UI variance.                                                | E2E        | R-005        | Candidate for future visual baseline checks.                                       |

### P3 (Low)

**Criteria:** Exploratory, optional, or deferred until product ownership clarifies scope.

| Test ID          | Requirement                                                            | Test Level         | Risk Link | Notes                                                   |
| ---------------- | ---------------------------------------------------------------------- | ------------------ | --------- | ------------------------------------------------------- |
| WEB-001-PERF-001 | Baseline browser rendering check for login and inventory pages.        | E2E / Browser Perf | R-004     | Only after establishing stable thresholds.              |
| WEB-001-PERF-002 | Protocol or hybrid load scenario for inventory and checkout endpoints. | API / Performance  | R-004     | Requires environment ownership and endpoint visibility. |
| WEB-001-VIS-001  | Visual-diff suite for `visual_user`.                                   | Visual             | R-005     | Defer until baseline governance exists.                 |

---

## NFR Coverage and Evidence Plan

| NFR Category    | Requirement / Threshold                                                              | Planned Validation                                                    | Tool / Level    | Evidence Artifact                       | Priority |
| --------------- | ------------------------------------------------------------------------------------ | --------------------------------------------------------------------- | --------------- | --------------------------------------- | -------- |
| Security        | Locked-out and logged-out users must not retain protected access. Threshold UNKNOWN. | Negative login, logout, and direct-route checks.                      | Playwright E2E  | HTML report, trace.zip, screenshots     | P0       |
| Performance     | Inventory and checkout views should remain responsive. Threshold UNKNOWN.            | Browser timing smoke in PR; scheduled baseline and load checks later. | Playwright + k6 | Timing log, k6 summary, dashboard trend | P1       |
| Reliability     | Cart and checkout state must remain deterministic across transitions.                | Repeatable isolated cart/checkout scenarios with retry traces.        | Playwright E2E  | Trace artifacts, retry report           | P0       |
| Maintainability | Test execution must remain isolated and parallel-safe.                               | Auth-state reuse strategy review and first-retry trace policy.        | CI / Framework  | Config diff, CI artifacts               | P1       |

Missing thresholds or evidence sources:

- No agreed response-time SLOs were supplied.
- No approved browser matrix or device matrix was supplied.
- No owned telemetry or backend observability source was supplied for protocol-level correlation.

---

## Execution Strategy

**Philosophy:** Run all functional UI coverage in PRs when the suite stays within roughly 15 minutes. Defer only expensive or long-running performance checks.

| Cadence | Scope                                                                                                 | Goal                                              |
| ------- | ----------------------------------------------------------------------------------------------------- | ------------------------------------------------- |
| PR      | All P0 and P1 functional Playwright tests; any fast P2 validations that keep suite time within target | Catch flow breaks before merge                    |
| Nightly | Full functional regression including persona-variation checks and repeated retry-sensitive scenarios  | Detect flake, state bleed, and slower regressions |
| Weekly  | Performance baseline checks, exploratory persona suites, and any hybrid or protocol load experiments  | Track trends and deeper reliability signals       |

Implementation notes based on current guidance:

- Favor resilient role- and text-based locators over DOM-coupled selectors.
- Keep tests isolated; if shared auth state mutates server-side data, switch to one account per worker.
- Record traces on first retry in CI for debuggability.
- Use Playwright parallelism for independent tests; avoid serial grouping unless state makes it unavoidable.
- For performance, use mostly protocol-level load with limited browser-level checks when moving beyond smoke coverage.

---

## Resource Estimates

| Priority | Estimated Effort | Notes                                                  |
| -------- | ---------------- | ------------------------------------------------------ |
| P0       | ~12-18 hours     | Core happy-path and security-state coverage            |
| P1       | ~10-16 hours     | Navigation, sorting, reset, and validation flows       |
| P2       | ~6-10 hours      | Persona-variation and low-risk behavioral checks       |
| P3       | ~2-4 hours       | Optional baselines and deferred exploratory automation |
| Total    | ~30-48 hours     | Approximately ~1-1.5 weeks including stabilization     |

Prerequisites:

- Stable public environment access
- Named test-ownership decision for cross-browser scope
- Optional performance environment and threshold ownership if load testing is required

---

## Quality Gate Criteria

### Pass/Fail Thresholds

- **P0 pass rate**: 100%
- **P1 pass rate**: >=95% with explicit triage for failures
- **High-risk mitigations**: complete or formally waived before release use
- **Coverage target**: >=80% of identified critical shopper-path scenarios
- **NFR evidence**: a planned evidence source exists for each in-scope NFR category

### Non-Negotiable Requirements

- [ ] Checkout completion path passes end-to-end.
- [ ] Locked-out and post-logout access checks pass.
- [ ] Cart badge, contents, and summary totals remain consistent.
- [ ] No open high-risk item lacks an owner and mitigation.
- [ ] Performance concerns remain informational until measurable thresholds are defined, then move into formal gate criteria.

---

## Mitigation Plans

### R-001: Checkout completion failure (Score: 6)

**Mitigation Strategy:**

1. Keep one deterministic end-to-end checkout test in PR coverage.
2. Assert each stage transition explicitly: cart, checkout info, summary, completion.
3. Capture trace and screenshot artifacts on retry to isolate page-state or timing faults.

**Owner:** QA
**Timeline:** Before release
**Status:** Planned
**Verification:** Green Playwright run with retained trace on failure only.

### R-002: Access-state handling defect (Score: 6)

**Mitigation Strategy:**

1. Add negative login coverage for `locked_out_user`.
2. Add direct protected-route checks after logout.
3. Reuse auth state only where isolation remains safe.

**Owner:** QA
**Timeline:** Before release
**Status:** Planned
**Verification:** Auth suite passes with no unauthorized protected-page access.

### R-003: Cart state desynchronization (Score: 6)

**Mitigation Strategy:**

1. Cover add, remove, reset, and badge updates as independent tests.
2. Avoid interdependent serial tests; create fresh state per test.
3. Run nightly repetition for the highest-change stateful scenarios.

**Owner:** QA
**Timeline:** Before release
**Status:** Planned
**Verification:** Repeated isolated runs produce stable cart state and no flake.

### R-004: Core-flow performance degradation (Score: 6)

**Mitigation Strategy:**

1. Define response-time thresholds with product/platform owners.
2. Start with smoke-level browser timing and average-load protocol checks.
3. Schedule recurring trend tests outside PR gating until thresholds and environment maturity improve.

**Owner:** QA + Platform
**Timeline:** Pre-release
**Status:** Planned
**Verification:** Baseline reports collected twice per run cadence with trend comparison.

---

## Assumptions and Dependencies

### Assumptions

1. WEB-001 represents the full public shopper flow of Sauce Demo rather than a smaller story slice.
2. Published login personas are intentional test data and remain stable enough for automation.
3. The primary release risk is user-journey correctness, not API-contract completeness, because no backend ownership was supplied.

### Dependencies

1. Product owner or requestor confirms the synthetic epic identifier and scope grouping.
2. Platform or product owner defines measurable NFR thresholds before any release gating depends on performance or auth timeout values.
3. A supported browser/device matrix is provided if cross-browser confidence is required.

### Risks to Plan

- **Risk**: Public demo behavior may change without notice.
  - **Impact**: Automated tests may fail due to test-data or UI drift unrelated to product quality.
  - **Contingency**: Keep selector strategy resilient and review persona-dependent failures with trace evidence before triage.

---

## Follow-on Workflows (Manual)

- Run `AT` / `bmad-testarch-atdd` to turn P0 scenarios into failing acceptance tests.
- Run `TA` / `bmad-testarch-automate` to generate prioritized Playwright automation assets.
- Run `CI` / `bmad-testarch-ci` to scaffold PR, nightly, and weekly execution.

---

## Approval

Pending scope confirmation for synthetic epic `WEB-001` and NFR threshold definition.
