# Architecture

## Stack
- Next.js 15 App Router
- TypeScript
- Tailwind CSS + shadcn/ui
- Prisma + PostgreSQL
- NextAuth/Auth.js (`next-auth` v4 + Prisma Adapter)
- Zod
- React Hook Form
- bcryptjs
- Resend

## Project Structure
- `app/`: route segments, pages, route handlers, and server actions
- `components/`: visual components split by public/admin/developer/account surfaces
- `lib/`: auth config, prisma client, permissions, validation schemas, and feature utilities
- `prisma/`: schema and seed scripts
- `docs/`: implementation rules, architecture, and operations references

## Authentication Architecture
- NextAuth route: `app/api/auth/[...nextauth]/route.ts`
- Providers:
  - Credentials (email/password)
  - Google
  - Facebook
  - X/Twitter
- Adapter: Prisma adapter for `User`, `Account`, `Session`, `VerificationToken`
- Session strategy: JWT with enriched claims (`id`, `role`, verification flags)

## Registration and Verification Architecture
- Credentials sign-up is a two-step process:
  1. `PendingRegistration` creation + verification code email
  2. Verify code then create real `User`
- No credentials `User` row is created before code verification
- Verification code is stored as hash + expiration

## Authorization Architecture
- Route-level server checks:
  - `/account/*`: authenticated
  - `/admin/*`: `OWNER` or `ADMIN`
  - `/developer/*`: `DEVELOPER` or `ADMIN`
- UI link visibility is secondary; server checks are the source of truth

## Bookings and Reviews Architecture
- Bookings and reviews are tied to persisted `Tour` records
- Booking creation requires authenticated and email-verified account
- Review creation requires authenticated and email-verified account
- Public review queries include only `Review.status = APPROVED`
- Admin moderation updates review status and moderation metadata

## Operational Notes
- Seed script supports development role accounts from environment variables
- Test-only credential shortcuts must stay disabled in production
- OAuth providers can produce partial profile data; missing-email onboarding is supported
