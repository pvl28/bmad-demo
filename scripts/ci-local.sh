#!/usr/bin/env bash

set -euo pipefail

echo 'Installing clean dependencies to mirror CI...'
npm ci

echo 'Installing Playwright browser dependencies...'
npx playwright install --with-deps chromium

echo 'Running framework sanity discovery...'
npm run lint

echo 'Running Playwright suite...'
npm run test:e2e -- "$@"