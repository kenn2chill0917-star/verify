# Block Metric Feature Inventory

## Completed or partially completed

| Feature | State | Implementation |
| --- | --- | --- |
| Solana wallet lookup API | Partial | `block-metric-api/server.mjs`, `block-metric-api/solana.mjs` |
| On-chain balance retrieval | Complete (for Solana) | `getBalance` RPC integration |
| Token account retrieval | Complete (for Solana) | `getTokenAccountsByOwner` RPC integration |
| Recent transaction signature history | Complete (for Solana) | `getSignaturesForAddress` RPC integration |
| API input validation | Complete | `block-metric-api/validators.mjs` |
| API key protection hook | Complete | `BLOCK_METRIC_API_KEY` enforcement |
| Responsive dashboard shell | Partial | `block-metric.html` |
| CORS configuration | Complete | `BLOCK_METRIC_ALLOWED_ORIGIN` |

## Incomplete or missing

| Feature | State | Gap |
| --- | --- | --- |
| Multi-network support | Missing | Only Solana is implemented |
| Customer account registration/login | Missing | No user auth backend |
| Authorization model (roles/entitlements) | Missing | No user/session identity layer |
| Customer data persistence | Missing | No DB schema or storage |
| Subscription tiers and billing | Missing | No payment processor integration |
| Usage limits enforcement | Missing | No per-account metering |
| Monitoring and error reporting | Missing | No metrics/alerting integration |
| Backup/recovery implementation | Missing | No database backup pipeline |
| Production backend deployment | Missing | No runtime infra definition |
