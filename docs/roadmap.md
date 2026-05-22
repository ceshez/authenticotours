# Roadmap

## Phase 1: Foundation (Completed)
- Next.js + Tailwind + Prisma setup
- Core architecture/docs baseline

## Phase 2: Public Experience (In Progress)
- Public pages and tour browsing surfaces
- Approved-review-only public visibility

## Phase 3: Development Auth Simplification (Current)
- Direct credentials registration into `User` (role `USER`)
- Credentials login/session flow
- Protected account/admin/developer routes maintained
- No active Resend verification requirement in this temporary phase

## Required Pre-Launch Auth Hardening (Future, Mandatory)
- Restore email ownership verification for credentials registration
- Re-enable verification flow before production/customer launch

## Next OAuth Phase
- Integrate Google OAuth first
- Keep provider config optional until fully tested

## Later OAuth Phase
- Add Facebook OAuth
- Add X/Twitter OAuth
- Validate provider-specific missing-email behaviors

## Ongoing Product Phases
- Admin operations expansion
- Developer content tooling
- Production hardening, rate limiting, observability, deployment polish
