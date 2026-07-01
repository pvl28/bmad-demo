#!/usr/bin/env bash

set -euo pipefail

base_ref="${1:-${BASE_REF:-origin/main}}"

if git rev-parse --verify "$base_ref" >/dev/null 2>&1; then
  range="$base_ref...HEAD"
elif git rev-parse --verify HEAD~1 >/dev/null 2>&1; then
  range='HEAD~1...HEAD'
else
  range=''
fi

if [ -n "$range" ]; then
  git diff --name-only "$range" \
    | grep -E '^tests/.+\.(spec|red\.spec)\.js$' \
    | sort -u || true
else
  find tests -type f \( -name '*.spec.js' -o -name '*.red.spec.js' \) | sort
fi