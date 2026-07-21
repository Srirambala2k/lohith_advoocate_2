import Image from "next/image";
import { GraduationCap, Landmark, CalendarClock } from "lucide-react";
import { Section } from "@/components/layout/section";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { BorderRotate } from "@/components/ui/animated-gradient-border";
import { InstagramIcon, LinkedinIcon } from "@/components/shared/social-icons";
import { brandGradient } from "@/lib/gradients";
import { siteConfig } from "@/lib/constants/site-config";

const credentials = [
  { icon: Landmark, label: "Enrolled at", value: siteConfig.court },
  { icon: GraduationCap, label: "Education", value: siteConfig.education },
  { icon: CalendarClock, label: "Practicing since", value: siteConfig.since },
];

const socialLinks = [
  { label: "Instagram", href: siteConfig.instagramUrl, icon: InstagramIcon },
  { label: "LinkedIn", href: siteConfig.linkedinUrl, icon: LinkedinIcon },
];

export function About() {
  return (
    <Section id="about" className="bg-background">
      <div className="grid gap-12 md:grid-cols-2 md:items-center">
        <ScrollReveal>
          <BorderRotate
            className="w-full max-w-sm"
            animationMode="auto-rotate"
            animationSpeed={7}
            borderWidth={3}
            borderRadius={18}
            gradientColors={brandGradient}
            backgroundColor="var(--background)"
          >
            <div className="relative aspect-4/5 w-full overflow-hidden rounded-2xl shadow-gold">
              <Image
                src="/images/loh_profile.jpg"
                alt={`${siteConfig.fullName}, advocate at the ${siteConfig.court}`}
                fill
                sizes="(min-width: 768px) 384px, 90vw"
                className="object-cover object-top"
              />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/45 via-navy/5 to-transparent"
              />
            </div>
          </BorderRotate>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <p className="text-sm font-semibold tracking-wide text-gold uppercase">
            About the Advocate
          </p>
          <h2 className="mt-3 text-3xl font-semibold text-navy sm:text-4xl">
            {siteConfig.fullName}
          </h2>
          <p className="mt-5 leading-relaxed text-charcoal/80">
            Practicing at the {siteConfig.court} since {siteConfig.since},{" "}
            {siteConfig.fullName} brings focused, client-first representation
            to criminal defense, divorce, consumer, and family law matters.
            Every case is handled with discretion, clear communication, and a
            commitment to pursuing the best possible outcome.
          </p>

          <dl className="mt-8 space-y-4">
            {credentials.map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex items-start gap-3">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-accent text-navy">
                  <Icon className="size-4" aria-hidden />
                </span>
                <div>
                  <dt className="text-xs font-medium tracking-wide text-charcoal/60 uppercase">
                    {label}
                  </dt>
                  <dd className="text-sm font-medium text-charcoal">{value}</dd>
                </div>
              </div>
            ))}
          </dl>

          <div className="mt-6 flex items-center gap-4">
            {socialLinks.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex size-9 items-center justify-center rounded-full bg-accent text-navy transition-colors hover:bg-navy hover:text-gold"
              >
                <Icon className="size-4" aria-hidden />
              </a>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </Section>
  );
}
