# Testing Guide

## 1. Credentials Registration
1. Open `/auth/register`.
2. Register with first name, last name, email, password, confirm password.
3. Confirm:
   - account is created directly
   - no verification-code step is required
   - user is redirected to login success state

## 2. Login / Logout
1. Sign in with registered credentials.
2. Verify session-aware navbar updates.
3. Logout and verify navbar returns to logged-out actions.
4. Try invalid credentials and confirm safe friendly error.

## 3. Booking and Review Auth Requirements
1. As logged-out user, attempt booking/review submission from a tour page and confirm auth requirement.
2. As logged-in USER, create booking.
3. As logged-in USER, submit review.
4. Confirm review remains pending until moderated.

## 4. Admin/Developer Route Protection
1. Logged-out access to `/admin` and `/developer` should be blocked.
2. USER role should not access admin/developer dashboards.
3. OWNER/ADMIN should access `/admin`.
4. DEVELOPER/ADMIN should access `/developer`.

## 5. Local Role Testing (Manual, Safe)
1. Register a normal account through the UI.
2. Run: `npx prisma studio`
3. Open the `User` record.
4. Temporarily change `role`:
   - `USER` -> `OWNER`, `DEVELOPER`, or `ADMIN`
5. Re-test protected views.
6. Do not expose this as public app functionality.

## 6. Admin Operations
1. As OWNER/ADMIN, open `/admin/bookings` and update booking status.
2. As OWNER/ADMIN, open `/admin/reviews` and approve/reject/hide reviews.
3. Confirm only approved reviews are public.

## 7. Interaction Feedback Regression Checklist
1. Registration submit button changes to `Creating account...` while pending.
2. Registration duplicate email shows `An account with this email already exists.`.
3. Registration unexpected failure shows `We couldn't create your account. Please try again.`.
4. Registration success redirects to login and shows toast `Account created successfully.`.
5. Login submit button changes to `Signing in...` while pending.
6. Invalid login shows friendly `Invalid email or password.` feedback without revealing account existence.
7. Logout action changes to `Signing out...` and blocks repeat clicks.
8. Account profile update button changes to `Saving changes...` and shows success/error toast.
9. Tour booking form button changes to `Sending request...` and blocks duplicate submit.
10. Booking success shows toast `Your booking request has been sent.` and inline pending-status confirmation.
11. Booking failure shows toast `We couldn't send your booking request. Please try again.` with values preserved.
12. Review submit button changes to `Submitting review...` and blocks duplicate submit.
13. Review success shows toast `Your review was submitted for approval.` and inline moderation confirmation text.
14. Review failure shows toast `We couldn't submit your review. Please try again.`.
15. Admin review approve/reject/hide buttons show pending labels and disable conflicting clicks.
16. Admin review moderation success updates visible status and shows matching success toast.
17. Admin review moderation failure keeps prior status and shows `We couldn't update this review. Please try again.`.
18. Admin booking status save shows `Updating status...`, updates badge/status, and shows status-specific toast.
19. Admin booking failure shows `We couldn't update the booking status. Please try again.`.
20. Toasts are readable and unobtrusive on desktop and mobile layouts.
21. Keyboard focus-visible styles are visible for buttons, links, and form fields.
