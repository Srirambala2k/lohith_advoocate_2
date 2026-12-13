import Image from "next/image";
import { GraduationCap, Landmark, CalendarClock } from "lucide-react";
import { InstagramIcon, LinkedinIcon } from "@/components/shared/social-icons";
import { siteConfig } from "@/lib/constants/site-config";

const credentials = [
  { icon: Landmark, value: siteConfig.court },
  { icon: GraduationCap, value: siteConfig.education },
  { icon: CalendarClock, value: `Practicing since ${siteConfig.since}` },
];

const socialLinks = [
  { label: "Instagram", href: siteConfig.instagramUrl, icon: InstagramIcon },
  { label: "LinkedIn", href: siteConfig.linkedinUrl, icon: LinkedinIcon },
];

const CREAM = "#efeee9";

export function About() {
  return (
    <section
      id="about"
      className="relative w-full overflow-hidden bg-navy sm:min-h-[100dvh]"
    >
      {/* backdrop */}
      <div className="anim-fade-in absolute inset-0 bg-navy-gradient" />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
          backgroundSize: "28px 28px",
        }}
      />

      {/* eyebrow / section mark — normal flow on mobile, offset below the fixed navbar at sm+ */}
      <p
        className="anim-fade-up relative z-30 px-6 pt-24 font-heading text-sm tracking-wide sm:absolute sm:top-36 sm:left-10 sm:px-0 sm:pt-0"
        style={{ animationDelay: "800ms", color: CREAM }}
      >
        About the Advocate
      </p>

      {/* tagline + portrait band — its own sized box on mobile so it can't collide
          with the content footer below; becomes a no-op wrapper at sm+ so the
          original full-bleed absolute composition takes over */}
      <div className="relative z-10 mt-4 h-[46vh] min-h-[300px] w-full sm:contents">
        {/* floating tagline, behind the portrait — static, cascading opacity */}
        <div
          className="anim-fade-up absolute inset-x-0 top-0 z-10 overflow-hidden sm:top-[20vh]"
          style={{ animationDelay: "500ms" }}
        >
          <div className="anim-zoom-loop font-prata text-center leading-[0.95] text-white">
            <p className="text-4xl sm:text-[7.5vh]">Be the</p>
            <p className="text-4xl opacity-65 sm:text-[7.5vh]">voice for</p>
            <p className="text-4xl opacity-40 sm:text-[7.5vh]">the voiceless</p>
          </div>
        </div>

        {/* portrait cutout, layered above the marquee */}
        <div
          className="anim-rise-in pointer-events-none absolute bottom-0 left-1/2 z-20 aspect-[920/1576] h-[85%] w-auto -translate-x-1/2 sm:bottom-0 sm:h-[82%]"
          style={{ animationDelay: "300ms" }}
        >
          <Image
            src="/images/loh_profile_cutout.png"
            alt={`${siteConfig.fullName}, advocate at the ${siteConfig.court}`}
            fill
            sizes="(min-width: 640px) 45vh, 55vh"
            className="object-contain object-bottom"
            priority
          />
        </div>
      </div>

      {/* content footer — normal flow below the band on mobile; pinned to the
          bottom of the full-bleed section at sm+, clear of the fixed chat widget */}
      <div className="relative z-30 mt-8 flex flex-col gap-8 px-6 pb-16 sm:absolute sm:inset-x-0 sm:bottom-0 sm:mt-0 sm:flex-row sm:items-end sm:justify-between sm:px-10 sm:pb-28">
        <div
          className="anim-fade-up max-w-md"
          style={{ animationDelay: "1400ms" }}
        >
          <div
            className="anim-line mb-5 h-px w-16"
            style={{ animationDelay: "1200ms", backgroundColor: `${CREAM}66` }}
          />
          <p
            className="text-sm leading-relaxed sm:text-base"
            style={{ color: `${CREAM}b3` }}
          >
            Practicing at the {siteConfig.court} and its subordinate courts
            since {siteConfig.since}, {siteConfig.fullName} brings focused,
            client-first representation to civil law, criminal defense,
            divorce, consumer, family law, and registration matters. Every
            case is designed around its own story — no templates, no
            shortcuts, just discretion, clear communication, and steady
            advocacy from filing to final judgment.
          </p>

          <dl className="mt-5 flex flex-wrap gap-x-4 gap-y-2">
            {credentials.map(({ icon: Icon, value }) => (
              <div key={value} className="flex items-center gap-1.5">
                <Icon
                  className="size-3.5 shrink-0"
                  style={{ color: `${CREAM}80` }}
                  aria-hidden
                />
                <dd className="text-xs font-medium" style={{ color: `${CREAM}b3` }}>
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div
          className="anim-fade-up flex max-w-md flex-col items-start gap-6 sm:items-end sm:text-right"
          style={{ animationDelay: "1550ms" }}
        >
          <div>
            <p
              className="font-heading text-2xl font-semibold sm:text-3xl"
              style={{ color: CREAM }}
            >
              {siteConfig.fullName}
            </p>
            <p
              className="mt-2 text-sm font-medium tracking-wide uppercase sm:text-base"
              style={{ color: `${CREAM}d9` }}
            >
              Advocate &middot; {siteConfig.court} and its subordinate courts
              since {siteConfig.since}
            </p>
          </div>
          <div className="flex items-center gap-3">
            {socialLinks.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex size-9 items-center justify-center rounded-full border transition-colors hover:bg-gold hover:text-navy"
                style={{ borderColor: `${CREAM}33`, color: CREAM }}
              >
                <Icon className="size-4" aria-hidden />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
