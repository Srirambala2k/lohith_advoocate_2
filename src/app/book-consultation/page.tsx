import type { Metadata } from "next";
import { Section } from "@/components/layout/section";
import { Card, CardContent } from "@/components/ui/card";
import { ConsultationForm } from "@/components/forms/consultation-form";
import { siteConfig } from "@/lib/constants/site-config";

export const metadata: Metadata = {
  title: "Book a Consultation",
  description: `Schedule a consultation with ${siteConfig.fullName}.`,
  alternates: {
    canonical: "/book-consultation",
  },
};

export default function BookConsultationPage() {
  return (
    <Section className="pt-32 md:pt-40">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-semibold tracking-wide text-gold uppercase">
          Book a Consultation
        </p>
        <h1 className="mt-3 text-3xl font-semibold text-navy sm:text-4xl">
          Schedule time to discuss your case
        </h1>
        <p className="mt-4 text-charcoal/70">
          Pick a preferred date and share a few details — we&rsquo;ll confirm your
          appointment by phone or email.
        </p>
      </div>

      <Card className="mx-auto mt-14 max-w-2xl">
        <CardContent>
          <ConsultationForm />
        </CardContent>
      </Card>
    </Section>
  );
}
