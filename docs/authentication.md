# Authentication

## Current Development Mode (Temporary)
- Credentials registration creates users directly in `User`.
- Email verification by code (Resend) is temporarily disabled.
- Credentials login does **not** require pre-verified email in this phase.
- Public registration always creates `role = USER`.

## Stack
- `next-auth` v4
- `@next-auth/prisma-adapter`
- Prisma + PostgreSQL
- `bcryptjs` for password hashing
- Zod for input validation

## Credentials Registration Flow (Active)
1. User submits `/auth/register` with first name, last name, email, password, confirm password.
2. Server validates with Zod:
   - valid email
   - non-empty first/last name
   - password policy
   - password confirmation match
3. Server checks duplicate email.
4. Server hashes password with bcrypt.
5. Server creates `User` directly with:
   - `role = USER`
   - `passwordHash`
   - profile fields
6. User is redirected to login with a success message.

## Credentials Login Flow (Active)
- Email/password are validated with Zod.
- Password check uses bcrypt compare.
- Invalid credentials return safe friendly errors.
- No user is created during login.

## OAuth Status (Future Phase)
- Google/Facebook/X code paths are preserved but not required for current credentials development.
- OAuth buttons are only shown when corresponding provider env vars are configured.
- OAuth rollout is postponed (Google first in next phase).

## Verification/Resend Status (Disabled in Active Flow)
- Registration no longer sends verification email.
- Registration no longer creates `PendingRegistration`.
- Registration no longer redirects to `/auth/verify-email`.
- `PendingRegistration` schema/code remains for future production restoration.

## Security Rules
- Never store plain passwords.
- Never allow public role selection.
- Never create `OWNER`, `DEVELOPER`, or `ADMIN` from public registration.

## Pre-Production Requirement
- Email ownership verification must be restored before production/customer launch.
