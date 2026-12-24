# Security Policy

## Reporting a Vulnerability

Do **not** open a public GitHub issue for security vulnerabilities. Report suspected vulnerabilities privately to the repository maintainer with reproduction steps, affected route or component slug, and impact assessment.

## Security Commitments

- All external inputs and JSON imports are validated with strict Zod schemas.
- Zero `eval`, `new Function`, or execution of user-provided JavaScript or untrusted SVG markup.
- Syntax highlighting inside the Vexel UI docs workbench renders pure escaped React `<span>` nodes without `dangerouslySetInnerHTML`.
- No secrets, tokens, or database credentials are exposed to Client Components or `NEXT_PUBLIC_*` environment variables (verified via automated `.next/static` bundle scan).
- Canvas 2D exports sanitize filenames and cap dimensions, particle counts, and import sizes (128 KB).
- When optional cloud auth/storage are configured later, use separate Neon PostgreSQL branches for development, preview, and production with opaque `HttpOnly`, `Secure`, `SameSite=Lax` sessions.

See the live policy at `/security` when running Vexel UI locally.
