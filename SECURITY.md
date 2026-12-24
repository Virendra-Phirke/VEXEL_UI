# Security Policy

## Reporting a Vulnerability

Do **not** open a public GitHub issue for security vulnerabilities. Report suspected vulnerabilities privately to the repository maintainers with reproduction steps, affected component, and impact assessment.

## Security Commitments

- All external inputs are untrusted and validated server-side with Zod.
- No secrets, tokens, or database credentials are exposed to Client Components or `NEXT_PUBLIC_*` environment variables.
- OAuth 2.0 Authorization Code flow with PKCE via OpenAuth; opaque `HttpOnly`, `Secure`, `SameSite=Lax` sessions hashed in PostgreSQL with encrypted token material.
- No `eval`, `new Function`, or execution of user-provided JavaScript.
- Separate Neon PostgreSQL branches for development, preview, and production.

See [docs/06-SECURITY-THREAT-MODEL.md](docs/06-SECURITY-THREAT-MODEL.md) for the full threat model and launch checklist.
