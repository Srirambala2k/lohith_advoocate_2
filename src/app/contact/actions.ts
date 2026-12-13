"use server";

import { contactFormSchema, type ContactFormValues } from "@/lib/validations/contact";
import { getSupabaseServerClient } from "@/lib/supabase/server";
import { sendOfficeNotification } from "@/lib/email";
import { notifyOfficeOfEnquiry, sendClientThankYou } from "@/lib/whatsapp";
import { practiceAreas } from "@/lib/constants/practice-areas";

export interface SubmitContactFormResult {
  success: boolean;
  error?: string;
}

export async function submitContactForm(
  values: ContactFormValues
): Promise<SubmitContactFormResult> {
  const parsed = contactFormSchema.safeParse(values);
  if (!parsed.success) {
    return { success: false, error: "Please check the form and try again." };
  }

  const { name, city, email, phone: mobile, practiceArea, message } = parsed.data;
  const phone = `+91 ${mobile}`;
  const practiceAreaLabel =
    practiceAreas.find((area) => area.slug === practiceArea)?.title ?? practiceArea;

  const supabase = getSupabaseServerClient();
  const dbConfigured = Boolean(supabase);

  if (supabase) {
    const { error } = await supabase.from("contact_submissions").insert({
      name,
      city,
      email,
      phone,
      practice_area: practiceArea,
      message,
    });
    if (error) {
      console.error("[contact] Supabase insert failed:", error.message);
    }
  }

  let emailSent = false;
  try {
    const result = await sendOfficeNotification({
      subject: `New contact form submission — ${practiceAreaLabel}`,
      replyTo: email,
      html: `
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>City:</strong> ${city}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone}</p>
        <p><strong>Practice area:</strong> ${practiceAreaLabel}</p>
        <p><strong>Message:</strong></p>
        <p>${message.replace(/\n/g, "<br />")}</p>
      `,
    });
    emailSent = result.sent;
  } catch (err) {
    console.error("[contact] Email notification failed:", err);
  }

  let officeWhatsappSent = false;
  try {
    const summary = [
      `Full name: ${name}`,
      `Phone number: ${phone}`,
      `Email address: ${email}`,
      `City: ${city}`,
      `Nature of matter: ${practiceAreaLabel}`,
      `Message: ${message}`,
    ].join("\n");
    const result = await notifyOfficeOfEnquiry({ summary });
    officeWhatsappSent = result.sent;
    await sendClientThankYou({ name, phone });
  } catch (err) {
    console.error("[contact] WhatsApp notification failed:", err);
  }

  if (!dbConfigured && !emailSent && !officeWhatsappSent) {
    return {
      success: false,
      error:
        "This form isn't connected yet — please call or WhatsApp us directly using the details below.",
    };
  }

  return { success: true };
}
