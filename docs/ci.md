# CI Pipeline Guide

## Overview

This project uses GitHub Actions for Playwright CI in [.github/workflows/test.yml](.github/workflows/test.yml). The pipeline is designed for browser-based regression on Sauce Demo and includes sharded execution, burn-in loops, artifact collection, and an optional failure notification hook.

## Jobs

- `lint`: framework sanity gate using Playwright test discovery
- `test`: 4-way sharded Playwright execution with blob, HTML, and JUnit artifacts
- `burn-in`: 10-iteration flaky detection for changed specs on pull requests and scheduled runs
- `report`: merged Playwright report upload and job summary publication

## Local Mirror

Run the local CI mirror from Git Bash or another Bash-compatible shell:

```bash
bash scripts/ci-local.sh
```

Use `bash scripts/ci-local.sh tests/e2e/example.spec.js` to scope a local debug run.

## Artifact Policy

- JUnit XML is written to `test-results/junit.xml`
- HTML reports are generated under `playwright-report/`
- Blob reports are generated in CI under `blob-report/` so shard outputs can be merged
- Screenshots, traces, and video remain failure-oriented through Playwright config

## Burn-In Behavior

The burn-in job targets UI flakiness, so it runs only for pull requests and the weekly schedule. The helper script prefers changed spec files from `scripts/test-changed.sh`; when no diff is available, it falls back to the full Playwright suite.

## Quality Gates

- P0 scenarios must remain fully passing
- P1 scenarios are expected to remain stable; burn-in exists to detect emerging flakes
- `forbidOnly` is enabled on CI through Playwright config
- The report job always publishes a run summary so failed shards still leave evidence

## Notifications

If `SLACK_WEBHOOK_URL` is configured in repository secrets, the report job posts a failure notification containing a direct workflow URL. If the secret is absent, the notification step exits without failing the workflow.

## First Run

1. Add a Git remote and push the repository to GitHub.
2. Confirm the default branch is `main` or adjust the workflow triggers.
3. Open a pull request or run the workflow manually through `workflow_dispatch`.
4. Download the merged `playwright-report-merged` artifact to inspect HTML results.