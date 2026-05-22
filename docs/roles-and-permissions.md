# Roles and Permissions

## Roles
- `USER`
- `OWNER`
- `DEVELOPER`
- `ADMIN`

## Registration Rule
- Public registration always creates `USER` only.
- No public role picker is allowed.

## Permission Matrix

### USER
- Public site access
- `/account/*` access
- Own profile management
- Create own bookings
- Submit reviews (pending moderation)

### OWNER
- Everything USER can do
- `/admin/*` access
- Booking management
- Review moderation

### DEVELOPER
- `/developer/*` access
- Technical/dev surfaces
- No automatic booking/review admin rights unless also ADMIN

### ADMIN
- Full `/admin/*` and `/developer/*` access

## Protected Route Rules
- `/account/*`: authenticated only
- `/admin/*`: `OWNER` or `ADMIN`
- `/developer/*`: `DEVELOPER` or `ADMIN`

Server-side checks are the source of truth.

## Elevated Role Assignment Policy
- No seeded elevated test credentials are created automatically.
- Local testing approach:
  1. Register a normal USER account.
  2. Open Prisma Studio (`npx prisma studio`).
  3. Temporarily edit role to `OWNER`, `DEVELOPER`, or `ADMIN`.
- This is local/testing only and not exposed in-app.

## Production Rule
- OWNER assignment must be intentional and secure.
- Never expose production owner/admin credentials.
