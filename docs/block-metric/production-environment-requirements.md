# Block Metric Production Environment Requirements

## Application/runtime

- Node.js runtime compatible with repository engine policy (`^22.22.0 || >=24.8.0`)
- Separate static frontend hosting and backend API runtime
- TLS-enabled production domain for API and dashboard

## Security

- Managed secrets store (not plaintext in repo)
- API key rotation process and access controls
- Restricted CORS (`BLOCK_METRIC_ALLOWED_ORIGIN` set to exact production origin)
- HTTPS-only traffic for frontend and API

## Blockchain provider

- Production-grade Solana RPC provider endpoint
- Rate-limit/throughput SLA sufficient for target traffic
- Provider failover strategy (secondary RPC endpoint)

## Observability and operations

- Centralized structured logs
- Availability checks for `/health`
- Alerting on API error-rate/latency thresholds
- Incident escalation and rollback runbook

## Data and resilience

- Persistent database for customer/auth/billing layers (to be implemented)
- Automated backups and restore drills
- Staging environment mirroring production topology
