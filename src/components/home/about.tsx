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
      className="relative min-h-[100dvh] w-full overflow-hidden bg-navy"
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

      {/* floating tagline, behind the portrait — static, cascading opacity */}
      <div
        className="anim-fade-up absolute inset-x-0 top-[16vh] z-10 overflow-hidden sm:top-[20vh]"
        style={{ animationDelay: "500ms" }}
      >
        <div className="anim-zoom-loop font-prata text-center leading-[0.95] text-white">
          <p className="text-[4vh] sm:text-[7.5vh]">Be the</p>
          <p className="text-[4vh] opacity-65 sm:text-[7.5vh]">voice for</p>
          <p className="text-[4vh] opacity-40 sm:text-[7.5vh]">the voiceless</p>
        </div>
      </div>

      {/* portrait cutout, layered above the marquee — on mobile it stays within
          the marquee band so it doesn't collide with the stacked text below */}
      <div
        className="anim-rise-in pointer-events-none absolute bottom-[54%] left-1/2 z-20 aspect-[920/1576] h-[28%] w-auto -translate-x-1/2 sm:bottom-0 sm:h-[82%]"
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

      {/* eyebrow / section mark — offset below the fixed navbar */}
      <p
        className="anim-fade-up absolute top-24 left-6 z-30 font-heading text-sm tracking-wide sm:top-36 sm:left-10"
        style={{ animationDelay: "800ms", color: CREAM }}
      >
        About the Advocate
      </p>

      {/* content footer — extra bottom clearance keeps this clear of the fixed chat widget */}
      <div className="absolute inset-x-0 bottom-0 z-30 flex flex-col gap-8 px-6 pb-24 sm:flex-row sm:items-end sm:justify-between sm:px-10 sm:pb-28">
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
