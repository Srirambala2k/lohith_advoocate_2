import type { Metadata } from "next";
import Link from "next/link";
import { MapPin } from "lucide-react";
import { Section } from "@/components/layout/section";
import { locations } from "@/lib/constants/locations";
import { siteConfig } from "@/lib/constants/site-config";

const title = "Advocate near Tambaram, Selaiyur, Medavakkam & Velachery | Areas We Serve";
const description = `${siteConfig.fullName}, ${siteConfig.court} lawyer on Velachery Main Road, Medavakkam — serving Tambaram, Selaiyur, Camp Road, Sembakkam, Medavakkam, Pallikaranai, Velachery and nearby areas for criminal, civil, divorce, family and property cases.`;

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/lawyer-in" },
  openGraph: { title, description, url: `${siteConfig.url}/lawyer-in` },
};

export default function AreasPage() {
  return (
    <Section className="pt-32 md:pt-40">
      <div className="mx-auto max-w-3xl">
        <p className="text-sm font-semibold tracking-wide text-gold uppercase">
          Areas we serve
        </p>
        <h1 className="mt-3 text-3xl font-semibold text-navy sm:text-4xl">
          Advocate serving Tambaram to Velachery
        </h1>
        <p className="mt-6 leading-relaxed text-charcoal/80">
          The office of {siteConfig.fullName} is on Velachery Main Road in
          Medavakkam — the road that connects Velachery, Medavakkam, Camp Road,
          Selaiyur and Tambaram. Clients from all along this stretch, and from
          across {siteConfig.address.city}, come to us for criminal cases and
          bail, civil and property disputes, divorce and family matters,
          consumer complaints, registration work and {siteConfig.court} cases.
        </p>

        <ul className="mt-10 grid gap-3 sm:grid-cols-2">
          {locations.map((location) => (
            <li key={location.slug}>
              <Link
                href={`/lawyer-in/${location.slug}`}
                className="flex items-center gap-2 rounded-xl border border-border p-4 text-navy transition-colors hover:bg-accent"
              >
                <MapPin className="size-4 shrink-0 text-gold" aria-hidden />
                <span className="font-medium">Advocate in {location.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
