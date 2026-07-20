import { siteConfig } from "@/lib/constants/site-config";

const WHATSAPP_API_VERSION = process.env.WHATSAPP_API_VERSION ?? "v21.0";

function getWhatsAppConfig() {
  const accessToken = process.env.WHATSAPP_ACCESS_TOKEN;
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;
  if (!accessToken || !phoneNumberId) return null;
  return { accessToken, phoneNumberId };
}

function normalizeIndianWhatsAppNumber(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  return digits.length === 10 ? `91${digits}` : digits;
}

async function sendWhatsAppTemplate(to: string, templateName: string, bodyParams: string[]) {
  const config = getWhatsAppConfig();
  if (!config) return { sent: false as const };

  const res = await fetch(
    `https://graph.facebook.com/${WHATSAPP_API_VERSION}/${config.phoneNumberId}/messages`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${config.accessToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        messaging_product: "whatsapp",
        to,
        type: "template",
        template: {
          name: templateName,
          language: { code: "en" },
          components: [
            { type: "body", parameters: bodyParams.map((text) => ({ type: "text", text })) },
          ],
        },
      }),
    }
  );

  if (!res.ok) {
    console.error("[whatsapp] send failed:", await res.text());
    return { sent: false as const };
  }
  return { sent: true as const };
}

interface OfficeEnquiryParams {
  name: string;
  city: string;
  phone: string;
  caseDetails: string;
}

export async function notifyOfficeOfEnquiry({ name, city, phone, caseDetails }: OfficeEnquiryParams) {
  return sendWhatsAppTemplate(
    normalizeIndianWhatsAppNumber(siteConfig.whatsappNotifyNumber),
    process.env.WHATSAPP_TEMPLATE_OFFICE_NOTIFY ?? "office_new_enquiry",
    [name, city, phone, caseDetails]
  );
}

interface ClientThankYouParams {
  name: string;
  phone: string;
}

export async function sendClientThankYou({ name, phone }: ClientThankYouParams) {
  return sendWhatsAppTemplate(
    normalizeIndianWhatsAppNumber(phone),
    process.env.WHATSAPP_TEMPLATE_CLIENT_THANKYOU ?? "client_thank_you",
    [name]
  );
}
