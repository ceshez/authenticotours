# Database Plan

## Core Principles
- PostgreSQL through Prisma.
- Keep Auth.js adapter models compatible with `next-auth` v4.
- Preserve existing tour/content models while enabling real auth, booking, and review workflows.

## Enums
- `Role`: `USER`, `OWNER`, `DEVELOPER`, `ADMIN`
- `TourStatus`: `DRAFT`, `PUBLISHED`, `ARCHIVED`
- `BookingStatus`: `PENDING`, `CONFIRMED`, `CANCELLED`, `COMPLETED`
- `ReviewStatus`: `PENDING`, `APPROVED`, `REJECTED`, `HIDDEN`
- `InclusionType`: `INCLUDED`, `NOT_INCLUDED`, `RECOMMENDATION`

## Auth.js Models
- `User`
- `Account`
- `Session`
- `VerificationToken`

## User Model (Extended)
- `id`
- `email`
- `emailVerified`
- `passwordHash` (credentials users)
- `name`
- `firstName`
- `lastName`
- `image`
- `phone`
- `role`
- `requiresEmailVerification`
- relations: `accounts`, `sessions`, `bookings`, `reviews`, `moderatedReviews`
- timestamps: `createdAt`, `updatedAt`

## Pending Registration Model
- `id`
- `email` (unique)
- `firstName`
- `lastName`
- `passwordHash`
- `codeHash`
- `codeExpiresAt`
- `attempts`
- `lastSentAt`
- `createdAt`
- `updatedAt`

## Booking Model
- `id`
- `userId`
- `tourId`
- `preferredDate`
- `guestCount`
- `phone`
- `message`
- `status`
- timestamps: `createdAt`, `updatedAt`

Indexes:
- `userId`
- `tourId`
- `status`

## Review Model
- `id`
- `userId`
- `tourId`
- `rating` (1-5)
- `comment`
- `status`
- `moderatedAt` (optional)
- `moderatedById` (optional)
- timestamps: `createdAt`, `updatedAt`

Indexes:
- `tourId`
- `userId`
- `status`
- `moderatedById`

Public visibility rule:
- Only `APPROVED` reviews are shown publicly and included in public rating summaries.

## Tour Records
- Existing public tour pages may remain visually static for now.
- Tours are still seeded into Prisma for referential integrity with bookings/reviews.

## Seeding Strategy
- Seed minimal categories/tours used by the public UI.
- Seed role-specific development accounts from environment variables.
- Never seed production owner credentials in version-controlled files.
