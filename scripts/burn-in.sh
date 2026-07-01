#!/usr/bin/env bash

set -euo pipefail

iterations="${BURN_IN_COUNT:-10}"

if ! [[ "$iterations" =~ ^[0-9]+$ ]]; then
  echo 'BURN_IN_COUNT must be a positive integer.' >&2
  exit 1
fi

args=()

if [ -n "${TEST_GREP:-}" ]; then
  args+=(--grep "$TEST_GREP")
fi

if [ "$#" -gt 0 ]; then
  args+=("$@")
fi

for ((index = 1; index <= iterations; index += 1)); do
  echo "Burn-in iteration ${index}/${iterations}"
  npx playwright test "${args[@]}"
done