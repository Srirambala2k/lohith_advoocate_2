"use server";

import { format } from "date-fns";
import { consultationFormSchema, type ConsultationFormValues } from "@/lib/validations/consultation";
import { getSupabaseServerClient } from "@/lib/supabase/server";
import { sendOfficeNotification } from "@/lib/email";
import { notifyOfficeOfEnquiry, sendClientThankYou } from "@/lib/whatsapp";
import { practiceAreas } from "@/lib/constants/practice-areas";

export interface SubmitConsultationResult {
  success: boolean;
  error?: string;
}

export async function submitConsultationRequest(
  values: ConsultationFormValues
): Promise<SubmitConsultationResult> {
  const parsed = consultationFormSchema.safeParse(values);
  if (!parsed.success) {
    return { success: false, error: "Please check the form and try again." };
  }

  const { name, city, email, phone: mobile, practiceArea, preferredDate, notes } = parsed.data;
  const phone = `+91 ${mobile}`;
  const practiceAreaLabel =
    practiceAreas.find((area) => area.slug === practiceArea)?.title ?? practiceArea;
  const formattedDate = format(preferredDate, "PPP");

  const supabase = getSupabaseServerClient();
  const dbConfigured = Boolean(supabase);

  if (supabase) {
    const { error } = await supabase.from("consultation_requests").insert({
      name,
      city,
      email,
      phone,
      practice_area: practiceArea,
      preferred_date: preferredDate.toISOString(),
      notes: notes ?? null,
    });
    if (error) {
      console.error("[book-consultation] Supabase insert failed:", error.message);
    }
  }

  let emailSent = false;
  try {
    const result = await sendOfficeNotification({
      subject: `New consultation request — ${practiceAreaLabel}`,
      replyTo: email,
      html: `
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>City:</strong> ${city}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone}</p>
        <p><strong>Practice area:</strong> ${practiceAreaLabel}</p>
        <p><strong>Preferred date:</strong> ${formattedDate}</p>
        ${notes ? `<p><strong>Notes:</strong></p><p>${notes.replace(/\n/g, "<br />")}</p>` : ""}
      `,
    });
    emailSent = result.sent;
  } catch (err) {
    console.error("[book-consultation] Email notification failed:", err);
  }

  let officeWhatsappSent = false;
  try {
    const summary = [
      `Full name: ${name}`,
      `Phone number: ${phone}`,
      `Email address: ${email}`,
      `City: ${city}`,
      `Nature of matter: ${practiceAreaLabel}`,
      `Preferred date: ${formattedDate}`,
      `Additional notes: ${notes ? notes : "—"}`,
    ].join("\n");
    const result = await notifyOfficeOfEnquiry({ summary });
    officeWhatsappSent = result.sent;
    await sendClientThankYou({ name, phone });
  } catch (err) {
    console.error("[book-consultation] WhatsApp notification failed:", err);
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
