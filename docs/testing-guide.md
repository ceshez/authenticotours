# Testing Guide

## 1. Seed Development Accounts
1. Set seed env vars (`SEED_*_EMAIL`, `SEED_*_PASSWORD`).
2. Run:
   - `npx prisma db seed`
3. Confirm accounts exist for:
   - USER
   - OWNER
   - DEVELOPER
   - ADMIN

## 2. Test Registration + Email Verification
1. Open `/auth/register`.
2. Submit valid user data.
3. Confirm redirect to `/auth/verify-email`.
4. Enter received code and confirm account creation.
5. Validate errors:
   - invalid code
   - expired code
   - too many attempts
   - email already registered
6. Validate resend cooldown behavior.

## 3. Test Login / Logout
1. Credentials login with verified account.
2. Confirm session-aware navbar updates.
3. Logout and confirm navbar returns to logged-out state.
4. Test invalid credentials error.
5. Test unverified credentials account error.

## 4. Test OAuth Providers
1. Test Google login.
2. Test Facebook login.
3. Test X/Twitter login.
4. Validate profile fields persisted when available.
5. If email missing from provider, confirm onboarding state blocks booking/review actions.

## 5. Test Role Access
1. USER:
   - Can access `/account`
   - Cannot access `/admin` or `/developer`
2. OWNER:
   - Can access `/admin`
   - Cannot access `/developer` unless ADMIN
3. DEVELOPER:
   - Can access `/developer`
   - Cannot access `/admin` unless ADMIN
4. ADMIN:
   - Can access both `/admin` and `/developer`

## 6. Test Booking Submission
1. Logged-out user visits tour detail and tries booking -> redirected to auth.
2. Logged-in verified user submits booking.
3. Confirm booking appears in:
   - `/account/bookings` (own bookings)
   - `/admin/bookings` (owner/admin full list)

## 7. Test Review Submission and Moderation
1. Logged-in verified user submits review.
2. Confirm status defaults to `PENDING`.
3. Owner/admin approves review in `/admin/reviews`.
4. Confirm only `APPROVED` review appears publicly.
5. Reject/hide and verify public removal behavior.

## 8. Test Unauthorized Route Protection
1. Access protected routes directly while logged out.
2. Access admin/developer routes with insufficient role.
3. Confirm server-side redirects or forbidden states are shown.
