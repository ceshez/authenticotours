# Environment Setup

## Required Local Variables (Current Phase)

```env
DATABASE_URL="postgresql://USER:PASSWORD@HOST:PORT/DATABASE?schema=public"
NEXTAUTH_SECRET="replace-with-generated-stable-secret"
NEXTAUTH_URL="http://localhost:3030"
```

Notes:
- Local app runs on port `3030`.
- `NEXTAUTH_URL` must match the active local port (`http://localhost:3030`).
- If `NEXTAUTH_URL` or `NEXTAUTH_SECRET` changes, clear stale auth cookies and sign in again.
- Never commit real secrets.

## PostgreSQL SSL Warning Troubleshooting
- The warning appears when the connection URL uses legacy SSL modes such as `sslmode=require`, `sslmode=prefer`, or `sslmode=verify-ca` with newer `pg-connection-string` behavior changes.
- To preserve the current stricter behavior when your provider supports it, use `sslmode=verify-full`.
- When updating your real `DATABASE_URL`, replace only the SSL mode value and keep every other URL parameter exactly as-is (schema, pooling, timeouts, limits, and any provider-specific options).

## Optional Future Variables (Not Required for Current Credentials Flow)

```env
# Future email verification before production
RESEND_API_KEY=""
EMAIL_FROM=""

# Future OAuth providers
AUTH_GOOGLE_ID=""
AUTH_GOOGLE_SECRET=""
AUTH_FACEBOOK_ID=""
AUTH_FACEBOOK_SECRET=""
AUTH_TWITTER_ID=""
AUTH_TWITTER_SECRET=""
```

Current status:
- Resend/email verification is disabled in active registration flow.
- OAuth is postponed; providers are optional and only active when configured.

## Local Database Setup
1. Create local PostgreSQL database.
2. Set `DATABASE_URL`.
3. Run:
   - `npx prisma migrate dev`
   - `npx prisma generate`
   - `npx prisma db seed`
