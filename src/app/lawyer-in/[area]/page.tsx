import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, MapPin, MessageCircle, Phone } from "lucide-react";
import { Section } from "@/components/layout/section";
import { buttonVariants } from "@/components/ui/button";
import { getLocation, localSearchServices, locations } from "@/lib/constants/locations";
import { siteConfig } from "@/lib/constants/site-config";
import { cn } from "@/lib/utils";

interface AreaPageProps {
  params: Promise<{ area: string }>;
}

export async function generateStaticParams() {
  return locations.map(({ slug }) => ({ area: slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: AreaPageProps): Promise<Metadata> {
  const { area } = await params;
  const location = getLocation(area);
  if (!location) return {};

  const title = `Advocate & Lawyer in ${location.name}, Chennai | Criminal, Civil & High Court`;
  const description = `Looking for an advocate in ${location.name}? ${siteConfig.fullName}, ${siteConfig.court} lawyer with an office on Velachery Main Road, Medavakkam, handles criminal cases & bail, civil and property disputes, divorce, family and consumer cases for clients in ${location.name}. Call ${siteConfig.phone}.`;

  return {
    // Absolute so the layout's "| Advocate Lohith" suffix doesn't push the
    // locality keywords out of the visible part of the search result title.
    title: { absolute: title },
    description,
    keywords: [
      `advocate in ${location.name}`,
      `lawyer in ${location.name}`,
      `criminal lawyer in ${location.name}`,
      `law office ${location.name}`,
      `legal advisor ${location.name}`,
      `divorce lawyer ${location.name}`,
      `property lawyer ${location.name}`,
      `high court lawyer ${location.name}`,
      `advocate near me ${location.name}`,
    ],
    alternates: { canonical: `/lawyer-in/${location.slug}` },
    openGraph: {
      title,
      description,
      url: `${siteConfig.url}/lawyer-in/${location.slug}`,
      type: "website",
      locale: "en_IN",
    },
  };
}

export default async function AreaPage({ params }: AreaPageProps) {
  const { area } = await params;
  const location = getLocation(area);
  if (!location) notFound();

  const nearby = location.nearby
    .map((slug) => getLocation(slug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const faqs = [
    {
      q: `Is there an advocate near ${location.name}?`,
      a: `Yes. ${siteConfig.fullName}'s law office is at ${siteConfig.address.full} — ${location.route} from ${location.name}. You can call or WhatsApp ${siteConfig.phone} to fix a time.`,
    },
    {
      q: `Do you handle criminal cases and bail for people in ${location.name}?`,
      a: `Yes. We handle police complaints and FIRs, anticipatory and regular bail, cheque bounce cases and criminal trials for clients from ${location.name} and across Chennai.`,
    },
    {
      q: `Can you take my ${location.name} case to the Madras High Court?`,
      a: `Yes. ${siteConfig.fullName} practises before the ${siteConfig.court} as well as the subordinate courts, and handles writ petitions, appeals, quash petitions and bail applications.`,
    },
    {
      q: `How do I book a consultation from ${location.name}?`,
      a: `Message us on WhatsApp or call ${siteConfig.phone} with your name, area and the nature of your case, and we will confirm a time to meet at the office or speak over the phone.`,
    },
  ];

  const pageUrl = `${siteConfig.url}/lawyer-in/${location.slug}`;
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "LegalService",
      "@id": `${pageUrl}#legalservice`,
      name: `${siteConfig.fullName} — Advocate serving ${location.name}`,
      url: pageUrl,
      image: `${siteConfig.url}/images/loh_profile.jpg`,
      telephone: siteConfig.phoneHref.replace("tel:", ""),
      email: siteConfig.email,
      address: {
        "@type": "PostalAddress",
        streetAddress: `${siteConfig.address.line1}, ${siteConfig.address.line2}`,
        addressLocality: "Medavakkam, Chennai",
        addressRegion: siteConfig.address.state,
        postalCode: siteConfig.address.postalCode,
        addressCountry: siteConfig.address.country,
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: siteConfig.geo.latitude,
        longitude: siteConfig.geo.longitude,
      },
      areaServed: [
        {
          "@type": "Place",
          name: `${location.name}, Chennai`,
          ...(location.pincode && {
            address: {
              "@type": "PostalAddress",
              addressLocality: location.name,
              postalCode: location.pincode,
              addressRegion: siteConfig.address.state,
              addressCountry: siteConfig.address.country,
            },
          }),
        },
        ...nearby.map((item) => ({ "@type": "Place", name: `${item.name}, Chennai` })),
      ],
      knowsAbout: localSearchServices.map((service) => service.label),
      sameAs: [siteConfig.instagramUrl, siteConfig.linkedinUrl],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: { "@type": "Answer", text: faq.a },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
        { "@type": "ListItem", position: 2, name: "Areas we serve", item: `${siteConfig.url}/lawyer-in` },
        { "@type": "ListItem", position: 3, name: location.name, item: pageUrl },
      ],
    },
  ];

  return (
    <Section className="pt-32 md:pt-40">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <div className="mx-auto max-w-3xl">
        <nav aria-label="Breadcrumb" className="text-xs text-charcoal/60">
          <Link href="/" className="hover:text-navy">Home</Link>
          {" / "}
          <Link href="/lawyer-in" className="hover:text-navy">Areas we serve</Link>
          {" / "}
          <span>{location.name}</span>
        </nav>

        <p className="mt-6 text-sm font-semibold tracking-wide text-gold uppercase">
          {siteConfig.court} Advocate
        </p>
        <h1 className="mt-3 text-3xl font-semibold text-navy sm:text-4xl">
          Advocate &amp; Lawyer in {location.name}, Chennai
        </h1>

        <p className="mt-6 leading-relaxed text-charcoal/80">{location.intro}</p>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row">
          <a
            href={siteConfig.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(buttonVariants({ variant: "gold", size: "lg" }), "h-12 gap-2 px-8 text-base")}
          >
            <MessageCircle className="size-4" aria-hidden />
            WhatsApp the advocate
          </a>
          <a
            href={siteConfig.phoneHref}
            className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-12 gap-2 px-8 text-base")}
          >
            <Phone className="size-4" aria-hidden />
            {siteConfig.phone}
          </a>
        </div>

        <h2 className="mt-12 text-xl font-semibold text-navy">
          Legal services for clients in {location.name}
        </h2>
        <ul className="mt-5 space-y-4">
          {localSearchServices.map((service) => (
            <li key={service.label} className="flex items-start gap-3">
              <Check className="mt-1 size-4 shrink-0 text-gold" aria-hidden />
              <div>
                <Link
                  href={`/practice-areas/${service.slug}`}
                  className="font-semibold text-navy hover:underline"
                >
                  {service.label} in {location.name}
                </Link>
                <p className="text-sm text-charcoal/75">{service.detail}</p>
              </div>
            </li>
          ))}
        </ul>

        <h2 className="mt-12 text-xl font-semibold text-navy">
          Reaching the office from {location.name}
        </h2>
        <div className="mt-4 flex items-start gap-2 rounded-xl border border-border bg-accent/40 p-4 text-sm text-charcoal/80">
          <MapPin className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden />
          <span>
            {siteConfig.address.full}. From {location.name}, the office is {location.route}.{" "}
            <a
              href={siteConfig.mapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-navy underline-offset-2 hover:underline"
            >
              Get directions
            </a>
          </span>
        </div>

        <h2 className="mt-12 text-xl font-semibold text-navy">Frequently asked questions</h2>
        <div className="mt-5 space-y-5">
          {faqs.map((faq) => (
            <div key={faq.q}>
              <h3 className="font-semibold text-navy">{faq.q}</h3>
              <p className="mt-1 text-sm leading-relaxed text-charcoal/80">{faq.a}</p>
            </div>
          ))}
        </div>

        {nearby.length > 0 && (
          <>
            <h2 className="mt-12 text-xl font-semibold text-navy">Also serving nearby</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {nearby.map((item) => (
                <Link
                  key={item.slug}
                  href={`/lawyer-in/${item.slug}`}
                  className="rounded-full border border-border px-3 py-1.5 text-sm text-navy transition-colors hover:bg-accent"
                >
                  Advocate in {item.name}
                </Link>
              ))}
            </div>
          </>
        )}

        <p className="mt-12 text-sm text-charcoal/60">
          This page is for general information only and does not constitute
          legal advice or an advertisement, in accordance with the Bar Council
          of India Rules.
        </p>
      </div>
    </Section>
  );
}
