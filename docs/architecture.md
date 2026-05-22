# Architecture

## Stack
- Next.js 15 App Router
- TypeScript
- Tailwind CSS + shadcn/ui
- Prisma + PostgreSQL
- NextAuth (`next-auth` v4) + Prisma Adapter
- Zod + React Hook Form
- bcryptjs

## Auth Architecture (Current Phase)
- Credentials registration creates users directly in `User`.
- Credentials login uses bcrypt password verification.
- Route protection remains server-side:
  - `/account/*`: authenticated
  - `/admin/*`: `OWNER` or `ADMIN`
  - `/developer/*`: `DEVELOPER` or `ADMIN`

## Auth Architecture (Deferred)
- `PendingRegistration` and verification-code tooling remain in schema/code for future restoration.
- Resend-driven verification is currently not part of active registration flow.

## OAuth Status
- Provider code paths exist for Google/Facebook/X.
- Providers are optional and only active when env vars are configured.
- OAuth rollout is postponed for a focused credentials-first phase.

## Booking and Review Integrity
- Booking and review submission still require authentication.
- Review moderation remains owner/admin only.
- Public review rendering remains `APPROVED` only.
