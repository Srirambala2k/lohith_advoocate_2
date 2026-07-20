import { z } from "zod";
import { practiceAreas } from "@/lib/constants/practice-areas";

export const consultationFormSchema = z.object({
  name: z.string().trim().min(2, "Enter your full name").max(120),
  city: z.string().trim().min(2, "Enter your city").max(80),
  email: z.email("Enter a valid email address"),
  phone: z
    .string()
    .trim()
    .min(10, "Enter a valid phone number")
    .max(15, "Enter a valid phone number"),
  practiceArea: z.enum(
    practiceAreas.map((area) => area.slug) as [string, ...string[]],
    { error: "Select the matter that best fits your case" }
  ),
  preferredDate: z.date({ error: "Pick a preferred date" }),
  notes: z.string().trim().max(2000).optional(),
});

export type ConsultationFormValues = z.infer<typeof consultationFormSchema>;
