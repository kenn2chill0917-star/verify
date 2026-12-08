# Block Metric Final Launch Checklist

## Product and data

- [ ] Wallet lookup returns real on-chain data for supported networks.
- [ ] Verified on-chain vs estimated values are clearly labeled in API/UI.
- [ ] Unsupported networks return explicit non-success error responses.

## Customer platform

- [ ] Registration, login, and session lifecycle are implemented and tested.
- [ ] Customer dashboard is functional on desktop and mobile.
- [ ] Account settings and support workflow are available.

## Security

- [ ] Authentication and authorization review completed.
- [ ] Input validation and sanitization enforced for all user-controlled fields.
- [ ] API keys/secrets stored in managed secret infrastructure.
- [ ] No private keys or seed phrases are accepted or persisted.
- [ ] Rate limiting and abuse controls enabled in production.

## Revenue

- [ ] Subscription tiers and usage limits are enforced.
- [ ] Billing integration is fully tested in non-live mode.
- [ ] Real payment collection is enabled only after explicit approval.

## Reliability and operations

- [ ] Automated tests and production builds pass.
- [ ] Monitoring, logging, and alerting are active.
- [ ] Rollback procedure is tested.
- [ ] Staging sign-off completed before production release.
