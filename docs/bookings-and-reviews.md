# Bookings and Reviews

## Booking Flow
1. User browses public tours without authentication.
2. Booking submission requires authenticated account.
3. If logged out, booking CTA redirects to login/register with clear explanation.
4. Booking form stores:
   - `tourId`
   - `preferredDate`
   - `guestCount`
   - `phone`
   - `message` (optional)
5. New bookings are created with `status = PENDING`.
6. User can see own bookings at `/account/bookings`.
7. Owner/admin can view and update all bookings at `/admin/bookings`.

## Booking Status Lifecycle
- `PENDING`
- `CONFIRMED`
- `CANCELLED`
- `COMPLETED`

Only owner/admin can change booking status.

## Review Submission Flow
1. Tour pages show public reviews.
2. Review submission requires authenticated account.
3. If logged out, user is prompted to sign in/register.
4. Submitted reviews include:
   - `tourId`
   - `rating` (1-5)
   - `comment`
5. New reviews are created with `status = PENDING`.
6. User sees confirmation that review will appear after approval.

## Review Moderation Lifecycle
- `PENDING`: awaiting moderation
- `APPROVED`: visible publicly
- `REJECTED`: not visible publicly
- `HIDDEN`: previously approved review hidden later

Owner/admin can moderate reviews in `/admin/reviews`.
Moderation metadata is stored:
- `moderatedAt`
- `moderatedById`

## Public Visibility Rule
- Only reviews with `status = APPROVED` are queryable/displayed in public pages and rating summaries.
