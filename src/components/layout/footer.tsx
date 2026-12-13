import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, Mail } from "lucide-react";
import { InstagramIcon, LinkedinIcon } from "@/components/shared/social-icons";
import { siteConfig } from "@/lib/constants/site-config";
import { locations } from "@/lib/constants/locations";

const socialLinks = [
  { label: "Instagram", href: siteConfig.instagramUrl, icon: InstagramIcon },
  { label: "LinkedIn", href: siteConfig.linkedinUrl, icon: LinkedinIcon },
];

const quickLinks = [
  { label: "About", href: "/#about" },
  { label: "Practice Areas", href: "/#practice-areas" },
  { label: "Testimonials", href: "/#testimonials" },
  { label: "Contact", href: "/contact" },
  { label: "Book Consultation", href: "/book-consultation" },
  { label: "Areas We Serve", href: "/lawyer-in" },
];

export function Footer() {
  return (
    <footer className="bg-navy-gradient text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2 font-heading text-lg font-semibold">
            <Image src="/lo8.jpg" alt="" width={24} height={24} className="rounded-full" />
            {siteConfig.name}
          </div>
          <p className="mt-3 max-w-xs text-sm text-white/70">
            Law office of {siteConfig.fullName} &middot; Junior Advocate,{" "}
            {siteConfig.court}. Practicing since {siteConfig.since}.
          </p>
          <p className="mt-3 max-w-xs text-xs text-white/50">
            Serving all of {siteConfig.address.city}, including{" "}
            {siteConfig.serviceAreas.slice(0, 5).join(", ")}, and beyond.
          </p>
          <div className="mt-5 flex items-center gap-4">
            {socialLinks.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="text-white/70 transition-colors hover:text-white"
              >
                <Icon className="size-5" aria-hidden />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-gold">
            Quick Links
          </h3>
          <ul className="mt-4 space-y-2">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-white/80 transition-colors hover:text-white"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-gold">
            Contact
          </h3>
          <ul className="mt-4 space-y-3 text-sm text-white/80">
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden />
              <span>{siteConfig.address.full}</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="size-4 shrink-0 text-gold" aria-hidden />
              <a href={siteConfig.phoneHref} className="hover:text-white">
                {siteConfig.phone}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="size-4 shrink-0 text-gold" aria-hidden />
              <a href={`mailto:${siteConfig.email}`} className="hover:text-white">
                {siteConfig.email}
              </a>
            </li>
          </ul>

          <div className="relative mt-4 overflow-hidden rounded-xl ring-1 ring-white/15">
            <iframe
              src={siteConfig.mapsEmbedUrl}
              className="h-40 w-full"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Office location map"
            />
            <a
              href={siteConfig.mapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute right-2 bottom-2 flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-medium text-navy shadow-gold transition-transform hover:scale-105"
            >
              <MapPin className="size-3.5 text-gold" aria-hidden />
              Get Directions
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto max-w-6xl px-6 py-6">
          <h3 className="text-xs font-semibold uppercase tracking-wide text-gold">
            Advocate near you
          </h3>
          <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-xs text-white/70">
            {locations.map((location) => (
              <li key={location.slug}>
                <Link href={`/lawyer-in/${location.slug}`} className="hover:text-white">
                  Advocate in {location.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-6 py-6 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {siteConfig.fullName}. All rights reserved.</p>
          <p>
            This website is for informational purposes only and does not constitute
            legal advice or advertisement, in accordance with the Bar Council of
            India Rules.
          </p>
          <p>
            Hero photograph &copy;{" "}
            <a
              href="https://commons.wikimedia.org/wiki/File:Madras_High_Court-3-North_fort_road-chennai-India.jpg"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white"
            >
              Yercaud-elango
            </a>
            , licensed under{" "}
            <a
              href="https://creativecommons.org/licenses/by/4.0/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white"
            >
              CC BY 4.0
            </a>
            .
          </p>
        </div>
      </div>
    </footer>
  );
}
