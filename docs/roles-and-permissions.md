# Roles and Permissions

## Roles
- `USER`
- `OWNER`
- `DEVELOPER`
- `ADMIN`

## Permission Matrix

### USER
- Access public website
- Access own account pages
- Manage own profile
- Create booking requests
- View own bookings
- Submit reviews (moderation required)

### OWNER
- Everything `USER` can do
- Access `/admin`
- View/manage all bookings
- Moderate reviews

### DEVELOPER
- Access `/developer`
- Access technical/developer preview tools
- Does not automatically receive owner booking/review management rights

### ADMIN
- Full access to admin + developer areas
- Operational superuser for development and testing

## Protected Route Rules
- `/account/*`: authenticated users only
- `/admin/*`: `OWNER` or `ADMIN`
- `/developer/*`: `DEVELOPER` or `ADMIN`

These checks are enforced server-side, not only by hidden navigation links.

## Production Owner Assignment Rule
- Public registration must **never** create `OWNER`, `DEVELOPER`, or `ADMIN`.
- In production, `OWNER` is assigned intentionally through secure seed/setup or protected DB administration only.
