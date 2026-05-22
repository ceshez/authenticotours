# Codex Rules

## Execution Principles
- Make the smallest safe change.
- Do not rewrite unrelated pages/files.
- Preserve existing architecture and approved visual identity docs.
- Keep features scoped to the active phase.
- Read relevant docs before implementation.

## Security and Auth Rules
- Never create `OWNER`, `DEVELOPER`, or `ADMIN` through public registration.
- Never expose production owner credentials.
- Never store plain verification codes.
- Never store plain passwords.
- Never expose secrets in code or docs.

## Booking and Review Rules
- Never allow unauthenticated booking submission.
- Never allow unauthenticated review submission.
- Never show unapproved reviews publicly.

## Product Scope Rules
- Do not implement payments yet.
- Do not implement real inventory/availability calendars yet.
- Do not implement image uploads yet.
- Use controlled structured fields for admin/developer content surfaces.
