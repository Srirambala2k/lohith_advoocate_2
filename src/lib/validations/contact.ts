import { z } from "zod";
import { practiceAreas } from "@/lib/constants/practice-areas";

export const contactFormSchema = z.object({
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
  message: z
    .string()
    .trim()
    .min(20, "Please share a few more details (min. 20 characters)")
    .max(2000),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;
