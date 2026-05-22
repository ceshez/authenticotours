import { Resend } from "resend";

type SendVerificationEmailInput = {
  email: string;
  firstName: string;
  code: string;
};

const resendApiKey = process.env.RESEND_API_KEY;
const emailFrom = process.env.EMAIL_FROM ?? "Authenticotours <noreply@example.com>";

const resend = resendApiKey ? new Resend(resendApiKey) : null;

export async function sendVerificationCodeEmail({
  email,
  firstName,
  code,
}: SendVerificationEmailInput) {
  const subject = "Your Authenticotours verification code";
  const html = `
    <div style="font-family: Arial, sans-serif; line-height: 1.5; color: #1e2a26;">
      <h2 style="margin-bottom: 8px;">Welcome to Authenticotours</h2>
      <p>Hi ${escapeHtml(firstName)},</p>
      <p>Use the verification code below to finish creating your account:</p>
      <p style="font-size: 28px; font-weight: 700; letter-spacing: 4px; color: #295d4f;">${code}</p>
      <p>This code expires in 10 minutes.</p>
      <p>If you did not request this, you can safely ignore this email.</p>
      <p style="margin-top: 20px;">The Authenticotours Team</p>
    </div>
  `;

  if (!resend) {
    if (process.env.NODE_ENV !== "production") {
      console.info("[DEV] Verification code email fallback", { email, code });
      return { delivered: false };
    }

    throw new Error("Email service is not configured.");
  }

  await resend.emails.send({
    from: emailFrom,
    to: email,
    subject,
    html,
  });

  return { delivered: true };
}

function escapeHtml(input: string) {
  return input
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
