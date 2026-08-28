import { MessageCircle, Phone, Scale } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { siteConfig } from "@/lib/constants/site-config";
import { cn } from "@/lib/utils";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-36 pb-24 text-white md:pt-44 md:pb-32">
      <video
        aria-hidden
        autoPlay
        muted
        loop
        playsInline
        poster="/images/madras-high-court.jpg"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
      >
        <source src="/video/hero-background.mp4" type="video/mp4" />
      </video>
      <div aria-hidden className="absolute inset-0 bg-navy-gradient opacity-15" />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-navy/80 via-navy/40 to-transparent" />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-navy/30 via-transparent to-transparent" />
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
