import { MessageCircle, Phone, Scale } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import InfiniteGallery from "@/components/ui/3d-gallery-photography";
import { siteConfig } from "@/lib/constants/site-config";
import { cn } from "@/lib/utils";

const heroGalleryImages = [
  { src: "/images/madras-high-court.jpg", alt: "Madras High Court building, Chennai" },
  { src: "https://images.unsplash.com/photo-1589994965851-a8f479c573a9?w=1200&auto=format&fit=crop&q=80", alt: "Lady Justice statue with scales and sword" },
  { src: "https://plus.unsplash.com/premium_photo-1695449439526-9cebdbfa1a2c?w=1200&auto=format&fit=crop&q=80", alt: "Judge's scale and law book on a table" },
  { src: "https://images.unsplash.com/photo-1555374018-13a8994ab246?w=1200&auto=format&fit=crop&q=80", alt: "Gavel on a wooden surface" },
  { src: "https://plus.unsplash.com/premium_photo-1698084059560-9a53de7b816b?w=1200&auto=format&fit=crop&q=80", alt: "Wooden desk with law books and a judge's scale" },
  { src: "https://images.unsplash.com/photo-1649653084130-06638e40ca25?w=1200&auto=format&fit=crop&q=80", alt: "Statue of Lady Justice holding a scale" },
  { src: "https://images.unsplash.com/photo-1505664194779-8beaceb93744?w=1200&auto=format&fit=crop&q=80", alt: "Law library book shelves" },
  { src: "https://images.unsplash.com/photo-1636652966850-5ac4d02370e9?w=1200&auto=format&fit=crop&q=80", alt: "Courthouse building with columns" },
  { src: "https://images.unsplash.com/photo-1535905557558-afc4877a26fc?w=1200&auto=format&fit=crop&q=80", alt: "Law library shelf" },
  { src: "https://images.unsplash.com/photo-1636652968964-22026624a69a?w=1200&auto=format&fit=crop&q=80", alt: "Courthouse building with columns" },
  { src: "/lo0.jpg", alt: "Advocate Lohith reviewing case documents with a colleague" },
  { src: "/lo1.jpg", alt: "Advocate Lohith discussing case papers with a colleague" },
  { src: "/lo3.jpg", alt: "Advocate signing a legal book beside scales of justice" },
  { src: "/lo4.jpg", alt: "Supreme Court of India building" },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-36 pb-24 text-white md:pt-44 md:pb-32">
      <InfiniteGallery
        images={heroGalleryImages}
        visibleCount={14}
        speed={0.6}
        autoPlaySpeed={0.7}
        className="pointer-events-none absolute inset-0 h-full w-full"
      />
      <div aria-hidden className="absolute inset-0 bg-navy-gradient opacity-70" />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
          backgroundSize: "28px 28px",
        }}
      />
      <div className="relative mx-auto flex max-w-6xl flex-col items-start px-6">
        <Badge
          variant="outline"
          className="mb-6 h-auto gap-1.5 border-white/20 px-3 py-1 text-white/90"
        >
          <Scale className="size-3" aria-hidden />
          {siteConfig.court} &middot; Since {siteConfig.since}
        </Badge>

        <h1 className="max-w-2xl font-heading text-4xl leading-tight font-semibold sm:text-5xl md:text-6xl">
          Trusted advocate in Chennai for criminal, civil &amp; family law
          cases
        </h1>

        <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/75">
          {siteConfig.fullName}, a {siteConfig.court} lawyer, represents
          clients across all of {siteConfig.address.city} — from{" "}
          {siteConfig.serviceAreas[0]} to Anna Nagar — in criminal defense,
          civil law, divorce, consumer, family law, and property registration
          matters.
        </p>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <a
            href={siteConfig.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(buttonVariants({ variant: "gold", size: "lg" }), "h-12 gap-2 px-8 text-base")}
          >
            <MessageCircle className="size-4" aria-hidden />
            Book via WhatsApp
          </a>
          <a
            href={siteConfig.phoneHref}
            className={cn(
              "inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-white/25 px-8 text-base font-medium text-white transition-colors hover:bg-white/10"
            )}
          >
            <Phone className="size-4" aria-hidden />
            {siteConfig.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
