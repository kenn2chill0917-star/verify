# Block Metric Security Audit Findings (Initial)

## High-priority findings

1. **No customer authentication system yet**  
   Impact: platform cannot safely expose customer-specific data or paid features.

2. **No persistent authorization model**  
   Impact: no role/ownership enforcement for customer resources.

3. **No secret manager integration**  
   Current state uses environment variables only; production needs managed secret storage and rotation.

4. **No backend deployment hardening baseline**  
   Missing WAF/CDN protections, host-level hardening standards, and runtime isolation policy.

## Medium-priority findings

1. **Rate limiting policy not yet enforced per client identity**  
   Current API includes upstream limit handling, but no account/IP quota framework.

2. **No centralized monitoring and alerting**  
   Basic logs exist, but no incident-focused telemetry pipeline.

3. **No dependency/vulnerability gate for new API path**  
   Existing CI does not yet include service-specific security scanning for the new backend slice.

## Controls implemented in this iteration

- Input validation for network, wallet address, and transaction limits.
- Explicit structured error responses (no silent fallback data).
- Optional API key requirement for protected routes.
- CORS and method restrictions on backend endpoints.
- No private keys or seed-phrase ingestion paths introduced.

## Required next mitigations

1. Add customer auth (registration, login, token/session lifecycle).
2. Add authorization checks based on account ownership/entitlements.
3. Integrate managed secrets and key rotation process.
4. Add per-IP and per-account rate limiting.
5. Add monitoring, audit logging, and alerting.
