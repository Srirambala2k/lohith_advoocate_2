import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, MapPin } from "lucide-react";
import { Section } from "@/components/layout/section";
import { buttonVariants } from "@/components/ui/button";
import { practiceAreas, type PracticeAreaSlug } from "@/lib/constants/practice-areas";
import { siteConfig } from "@/lib/constants/site-config";
import { cn } from "@/lib/utils";

interface PracticeAreaPageProps {
  params: Promise<{ slug: string }>;
}

function getPracticeArea(slug: string) {
  return practiceAreas.find((area) => area.slug === slug);
}

export async function generateStaticParams(): Promise<{ slug: PracticeAreaSlug }[]> {
  return practiceAreas.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PracticeAreaPageProps): Promise<Metadata> {
  const { slug } = await params;
  const area = getPracticeArea(slug);
  if (!area) return {};

  const title = `${area.title} in ${siteConfig.address.city}`;
  const description = `${area.summary} Serving all of ${siteConfig.address.city}, including ${siteConfig.serviceAreas.slice(0, 3).join(", ")}, and beyond.`;

  return {
    title,
    description,
    alternates: {
      canonical: `/practice-areas/${area.slug}`,
    },
    openGraph: {
      title,
      description,
    },
  };
}

export default async function PracticeAreaPage({ params }: PracticeAreaPageProps) {
  const { slug } = await params;
  const area = getPracticeArea(slug);
  if (!area) notFound();

  const { title, icon: Icon, longDescription, details } = area;

  return (
    <Section className="pt-32 md:pt-40">
      <div className="mx-auto max-w-3xl">
        <p className="text-sm font-semibold tracking-wide text-gold uppercase">
          Practice Area
        </p>
        <h1 className="mt-3 flex items-center gap-3 text-3xl font-semibold text-navy sm:text-4xl">
          <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-navy text-gold">
            <Icon className="size-5" aria-hidden />
          </span>
          {title} in {siteConfig.address.city}
        </h1>

        <p className="mt-6 leading-relaxed text-charcoal/80">{longDescription}</p>

        <div className="mt-8">
          <h2 className="text-lg font-semibold text-navy">What this covers</h2>
          <ul className="mt-4 space-y-3">
            {details.map((detail) => (
              <li key={detail} className="flex items-start gap-2 text-charcoal/80">
                <Check className="mt-1 size-4 shrink-0 text-gold" aria-hidden />
                {detail}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8 flex items-start gap-2 rounded-xl border border-border bg-accent/40 p-4 text-sm text-charcoal/70">
          <MapPin className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden />
          <span>
            Serving all of {siteConfig.address.city} — including{" "}
            {siteConfig.serviceAreas.join(", ")} — before the{" "}
            {siteConfig.court} and its subordinate courts.
          </span>
        </div>

        <p className="mt-8 text-sm text-charcoal/60">
          This page is for general information only and does not constitute
          legal advice or an advertisement, in accordance with the Bar
          Council of India Rules.
        </p>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <Link
            href="/book-consultation"
            className={cn(buttonVariants({ variant: "gold", size: "lg" }), "h-12 px-8 text-base")}
          >
            Book a Consultation
          </Link>
          <Link
            href="/#practice-areas"
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "h-12 px-8 text-base"
            )}
          >
            View all practice areas
          </Link>
        </div>
      </div>
    </Section>
  );
}
