# Codex Rules

## Core Principles
- Make the smallest safe change.
- Preserve existing visual identity and approved design docs.
- Do not rewrite unrelated functionality.

## Auth and Roles
- Never allow public role selection.
- Never create `OWNER`, `DEVELOPER`, or `ADMIN` through public registration.
- Never expose role-switching UI.
- Never store plain passwords.
- Before production, restore email ownership verification.

## Seed and Credentials Safety
- Never seed production owner/admin credentials.
- Do not auto-create elevated local accounts by default.
- Use manual local DB role changes only for development testing.

## OAuth Rollout
- Add OAuth providers one at a time.
- Start with Google in the next phase.
- Add Facebook and X/Twitter only in later phases.

## Booking and Review Safety
- Never allow unauthenticated booking submission.
- Never allow unauthenticated review submission.
- Never show unapproved reviews publicly.

## Mutation Feedback Rules
- Every user-facing mutation must include visible pending state feedback.
- Success feedback must be shown only after the server confirms the mutation.
- Error feedback must be friendly and never expose raw technical/internal details.
- Interaction polish must preserve the existing brand style and approved auth/role/business rules.
