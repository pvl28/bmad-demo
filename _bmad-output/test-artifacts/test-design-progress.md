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
  - ".agents/skills/bmad-testarch-test-design/resources/knowledge/playwright-cli.md"
  - "https://www.saucedemo.com/"
  - "https://playwright.dev/docs/best-practices"
  - "https://playwright.dev/docs/test-parallel"
  - "https://playwright.dev/docs/auth"
  - "https://playwright.dev/docs/trace-viewer"
  - "https://grafana.com/docs/k6/latest/testing-guides/load-testing-websites/"
  - "https://grafana.com/docs/k6/latest/testing-guides/automated-performance-testing/"
  - "https://docs.github.com/en/actions"
---

# Step 1: Detect Mode & Prerequisites

- Selected mode: Epic-level.
- Reason: the user supplied a single externally hosted product surface, not a PRD or ADR set. No BMAD epic file was provided, so the workflow uses the observed storefront behavior as the acceptance-criteria baseline for a greenfield test plan.
- Working epic identifier: WEB-001.
- Known limitation: no source repository or existing product test suite for Sauce Demo is present in this workspace.

# Step 2: Load Context & Knowledge Base

- Loaded configuration from `_bmad/tea/config.yaml`.
- Detected stack context: frontend web application under test, no local target codebase.
- Loaded workflow knowledge fragments for risk scoring, test levels, priorities, and NFR planning.
- Explored live application behavior at `https://www.saucedemo.com/`.
- Verified observable flows:
  - login page with published persona accounts
  - inventory list with sorting control
  - add-to-cart and cart quantity badge
  - checkout information, order summary, and order completion
  - locked-out negative-auth path
- Cross-checked strategy inputs with current Playwright, k6, and GitHub Actions documentation.

# Step 3: Risk & Testability Assessment

- Primary high risks:
  - authentication and access-state handling defects
  - cart and checkout state loss across page transitions
  - incorrect order total calculation or summary mismatch
  - frontend performance degradation on core inventory and checkout views
- Testability notes:
  - strong deterministic demo data and published personas improve controllability
  - UI-only public surface limits backend observability and protocol-level assertions
  - no documented SLOs or security thresholds were supplied; NFR values remain UNKNOWN

# Step 4: Coverage Plan & Execution Strategy

- Coverage model favors a small number of critical E2E tests for user journeys and API/component checks only when a product codebase becomes available.
- Execution model uses PR / Nightly / Weekly to avoid redundant restatement of scenario lists.
- P0/P1/P2/P3 priorities were assigned from observed user impact and risk scores.

# Step 5: Generate Outputs & Validate

- Output generated: `_bmad-output/test-artifacts/test-design-epic-web-001.md`.
- Validation completed against workflow checklist with these explicit assumptions:
  - Epic identifier synthesized as `WEB-001` because the user supplied a URL rather than a named epic.
  - Existing tests in this workspace are unrelated to Sauce Demo and were excluded from coverage analysis.
  - NFR thresholds remain UNKNOWN until the product owner or platform owner defines measurable targets.
