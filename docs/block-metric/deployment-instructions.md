# Block Metric Deployment Instructions (MVP Baseline)

## 1) Local validation

1. Start static site:
   ```sh
   npm start
   ```
2. Start Block Metric API:
   ```sh
   npm run start:block-metric-api
   ```
3. Open `http://localhost:8080/block-metric.html` and run wallet lookups against `http://localhost:8787`.

## 2) Required environment variables

Use `.env.block-metric.example` as the baseline:

- `BLOCK_METRIC_API_HOST`
- `BLOCK_METRIC_API_PORT`
- `BLOCK_METRIC_ALLOWED_ORIGIN`
- `BLOCK_METRIC_API_KEY` (recommended in non-local environments)
- `BLOCK_METRIC_REQUEST_TIMEOUT_MS`
- `BLOCK_METRIC_MAX_TRANSACTIONS`
- `SOLANA_RPC_URL`

## 3) Staging deployment guidance

1. Deploy static pages to staging host (or branch-scoped Pages target).
2. Deploy API service on isolated staging backend runtime.
3. Set staging-specific API key and restricted CORS origin.
4. Configure RPC endpoint for staging quota validation.
5. Execute end-to-end wallet lookup tests before production promotion.

## 4) Production deployment guidance

1. Provision backend runtime with TLS-terminated HTTPS endpoint.
2. Restrict CORS to production domain only.
3. Store API key and RPC credentials in managed secret storage.
4. Add reverse-proxy rate limiting and request logging.
5. Deploy static dashboard and ensure it points to production API URL.
6. Smoke-test `/health`, `/api/v1/networks`, and `/api/v1/wallet/:address`.

## 5) Rollback procedure

1. Keep last known-good backend image/artifact available.
2. If release fails, roll API deployment back first.
3. Revert dashboard changes that depend on incompatible API contract.
4. Validate health and wallet lookup after rollback.
