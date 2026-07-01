# CI Secrets Checklist

## Required

No CI secret is strictly required for the current Sauce Demo public-site workflow. The suite defaults to the public `BASE_URL` and the standard demo credentials already represented in the support factory layer.

## Optional

- `SLACK_WEBHOOK_URL`: enables failure notifications from the report job
- `BASE_URL`: override the target environment if you do not want the public Sauce Demo host
- `TEST_USERNAME`: override the default demo username if environment-specific credentials are needed later
- `TEST_PASSWORD`: override the default demo password if environment-specific credentials are needed later

## Repository Variables

- `BASE_URL` can be stored as a repository variable if you prefer non-secret configuration for environment targeting
- Keep non-production demo credentials out of the workflow file itself even when they are low sensitivity

## Security Notes

- Do not store credentials in cached paths or committed `.env` files
- For reusable workflows or manual dispatch inputs, pass user-controlled values through `env:` intermediaries before using them in `run:` blocks
- Treat reports, traces, and screenshots as test artifacts that may expose environment details