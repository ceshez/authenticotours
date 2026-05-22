# Environment Setup

## Required Variables

```env
DATABASE_URL="postgresql://USER:PASSWORD@HOST:PORT/DATABASE?schema=public"

NEXTAUTH_URL="http://localhost:3030"
NEXTAUTH_SECRET="replace-with-generated-secret"

AUTH_URL="http://localhost:3030"
AUTH_SECRET="replace-with-generated-secret"

AUTH_GOOGLE_ID=""
AUTH_GOOGLE_SECRET=""

AUTH_FACEBOOK_ID=""
AUTH_FACEBOOK_SECRET=""

AUTH_TWITTER_ID=""
AUTH_TWITTER_SECRET=""

RESEND_API_KEY=""
EMAIL_FROM="Authenticotours <noreply@example.com>"

SEED_USER_EMAIL=""
SEED_USER_PASSWORD=""
SEED_OWNER_EMAIL=""
SEED_OWNER_PASSWORD=""
SEED_DEVELOPER_EMAIL=""
SEED_DEVELOPER_PASSWORD=""
SEED_ADMIN_EMAIL=""
SEED_ADMIN_PASSWORD=""
```

Notes:
- `next-auth` v4 reads `NEXTAUTH_URL` and `NEXTAUTH_SECRET`.
- App-level helper aliases `AUTH_URL` and `AUTH_SECRET` are also supported for consistency.
- Never commit real secrets.

## Local Database Setup
1. Create local PostgreSQL database.
2. Set `DATABASE_URL`.
3. Run:
   - `npx prisma migrate dev`
   - `npx prisma generate`
   - `npx prisma db seed`

## Resend Setup
1. Create a Resend account and API key.
2. Set `RESEND_API_KEY`.
3. Set `EMAIL_FROM` to a verified sender/domain.
4. In local development without a valid key, the app should fail gracefully and log verification emails for debugging.

## Google OAuth Setup
1. Create OAuth credentials in Google Cloud Console.
2. Configure redirect URI:
   - `http://localhost:3030/api/auth/callback/google`
3. Set:
   - `AUTH_GOOGLE_ID`
   - `AUTH_GOOGLE_SECRET`

## Facebook OAuth Setup
1. Create Facebook app and OAuth credentials.
2. Configure redirect URI:
   - `http://localhost:3030/api/auth/callback/facebook`
3. Set:
   - `AUTH_FACEBOOK_ID`
   - `AUTH_FACEBOOK_SECRET`

## X/Twitter OAuth Setup
1. Create X developer app.
2. Configure OAuth callback URL:
   - `http://localhost:3030/api/auth/callback/twitter`
3. Set:
   - `AUTH_TWITTER_ID`
   - `AUTH_TWITTER_SECRET`

Important:
- X/Twitter may not always return email. The app supports post-login email completion + verification before bookings/reviews.
