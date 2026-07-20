import { Resend } from "resend";
import { siteConfig } from "@/lib/constants/site-config";

let resendClient: Resend | null | undefined;

/** Lazily-created Resend client. Returns null when RESEND_API_KEY isn't set. */
function getResendClient() {
  if (resendClient === undefined) {
    const apiKey = process.env.RESEND_API_KEY;
    resendClient = apiKey ? new Resend(apiKey) : null;
  }
  return resendClient;
}

interface NotifyParams {
  subject: string;
  html: string;
  replyTo?: string;
}

/** Sends a plain notification email to the firm inbox. No-op if Resend isn't configured. */
export async function sendOfficeNotification({ subject, html, replyTo }: NotifyParams) {
  const client = getResendClient();
  if (!client) return { sent: false as const };

  const from = process.env.RESEND_FROM_EMAIL ?? `${siteConfig.name} Website <onboarding@resend.dev>`;

  await client.emails.send({
    from,
    to: siteConfig.email,
    subject,
    html,
    replyTo,
  });

  return { sent: true as const };
}
