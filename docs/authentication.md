# Authentication

## Stack
- `next-auth` (Auth.js / NextAuth v4)
- `@next-auth/prisma-adapter`
- Prisma + PostgreSQL
- `bcryptjs` for password hashing
- `resend` for verification-code emails

## Supported Sign-In Methods
- Email + password credentials
- Google OAuth
- Facebook OAuth
- X/Twitter OAuth

## Credentials Registration Flow
1. User submits `/auth/register` with `firstName`, `lastName`, `email`, `password`, `confirmPassword`.
2. Server validates input with Zod and checks duplicate user email.
3. Server creates or updates a `PendingRegistration` record only (no `User` row yet).
4. Server generates a 6-digit code, hashes it, stores hash + expiry + attempts metadata.
5. Server sends code via Resend email.
6. User is redirected to `/auth/verify-email`.
7. User submits email + code.
8. If code hash matches and is not expired (and attempts remain), server creates real `User` with:
   - `emailVerified` timestamp set
   - `passwordHash` set
   - `role = USER`
9. Pending registration record is deleted.

## Verification Code Policy
- 6-digit numeric code
- Short expiration window (10 minutes)
- Only hash is stored in DB, never plain code
- Attempt counter is incremented on invalid tries
- Resend requests are throttled with a cooldown (`lastSentAt`)

## Login Behavior
- Credentials login allowed only for users with `emailVerified`
- Invalid credentials return a clear message
- Unverified credentials users get a clear verification requirement message

## OAuth Behavior
- OAuth users are persisted via Prisma adapter (`User`, `Account`)
- Stored profile fields when available:
  - email
  - name
  - firstName/given name
  - lastName/family name
  - image URL
- Provider account links are stored in `Account`

## Missing-Email OAuth Handling
- Some providers (especially X/Twitter v2) may not return email
- If usable email is missing:
  - User can sign in
  - User is marked as needing email verification onboarding
  - Booking/review submission is blocked until email is added and verified in-app

## Session and Redirect Behavior
- Session includes user `id`, `role`, and email-verification/onboarding flags
- `/account/*` routes require authenticated session
- `/admin/*` routes require `OWNER` or `ADMIN`
- `/developer/*` routes require `DEVELOPER` or `ADMIN`
- Unauthorized requests are redirected to login (or forbidden page for role mismatch)

## Security Notes
- Passwords are hashed with bcrypt, never stored plain
- Verification codes are hashed, never stored plain
- Role is assigned server-side; public registration always creates `USER`
- Zod validation is required for auth inputs and mutations

## Rate-Limit Status
- Implemented now:
  - Verification-code resend cooldown
  - Verification-code failed-attempt cap
- Planned next hardening step:
  - Persistent login-attempt rate limiting by IP + email (production middleware/edge store)
