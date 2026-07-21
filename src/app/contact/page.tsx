import type { Metadata } from "next";
import { MapPin, Phone, Mail, MessageCircle } from "lucide-react";
import { Section } from "@/components/layout/section";
import { Card, CardContent } from "@/components/ui/card";
import { ContactForm } from "@/components/forms/contact-form";
import { siteConfig } from "@/lib/constants/site-config";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${siteConfig.fullName} to discuss your legal matter.`,
  alternates: {
    canonical: "/contact",
  },
};

const contactDetails = [
  { icon: MapPin, label: "Office", value: siteConfig.address.full, href: siteConfig.mapsDirectionsUrl },
  { icon: Phone, label: "Phone", value: siteConfig.phone, href: siteConfig.phoneHref },
  { icon: Mail, label: "Email", value: siteConfig.email, href: `mailto:${siteConfig.email}` },
  { icon: MessageCircle, label: "WhatsApp", value: "Chat with us", href: siteConfig.whatsappHref },
];

export default function ContactPage() {
  return (
    <Section className="pt-32 md:pt-40">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-semibold tracking-wide text-gold uppercase">Contact</p>
        <h1 className="mt-3 text-3xl font-semibold text-navy sm:text-4xl">
          Get in touch
        </h1>
        <p className="mt-4 text-charcoal/70">
          Share the details of your matter and we&rsquo;ll get back to you within one
          business day.
        </p>
      </div>

      <div className="mt-14 grid gap-8 lg:grid-cols-5">
        <Card className="lg:col-span-3">
          <CardContent>
            <ContactForm />
          </CardContent>
        </Card>

        <div className="space-y-4 lg:col-span-2">
          {contactDetails.map(({ icon: Icon, label, value, href }) => {
            const content = (
              <div className="flex items-start gap-3">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-accent text-navy">
                  <Icon className="size-4" aria-hidden />
                </span>
                <div>
                  <p className="text-xs font-medium tracking-wide text-charcoal/60 uppercase">
                    {label}
                  </p>
                  <p className="text-sm font-medium text-charcoal">{value}</p>
                </div>
              </div>
            );

            return (
              <Card key={label}>
                <CardContent>
                  {href ? (
                    <a
                      href={href}
                      target={href.startsWith("http") ? "_blank" : undefined}
                      rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="block transition-opacity hover:opacity-80"
                    >
                      {content}
                    </a>
                  ) : (
                    content
                  )}
                </CardContent>
              </Card>
            );
          })}

          <div className="relative overflow-hidden rounded-2xl ring-1 ring-navy/10">
            <iframe
              src={siteConfig.mapsEmbedUrl}
              className="h-64 w-full"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Office location map"
            />
            <a
              href={siteConfig.mapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute right-3 bottom-3 flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm font-medium text-navy shadow-gold transition-transform hover:scale-105"
            >
              <MapPin className="size-4 text-gold" aria-hidden />
              Get Directions
            </a>
          </div>
        </div>
      </div>
    </Section>
  );
}
