import Link from "next/link";
import { Scale, MapPin, Phone, Mail } from "lucide-react";
import { siteConfig } from "@/lib/constants/site-config";

const quickLinks = [
  { label: "About", href: "/#about" },
  { label: "Practice Areas", href: "/#practice-areas" },
  { label: "Testimonials", href: "/#testimonials" },
  { label: "Contact", href: "/contact" },
  { label: "Book Consultation", href: "/book-consultation" },
];

export function Footer() {
  return (
    <footer className="bg-navy-gradient text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2 font-heading text-lg font-semibold">
            <Scale className="size-5 text-gold" aria-hidden />
            {siteConfig.name}
          </div>
          <p className="mt-3 max-w-xs text-sm text-white/70">
            Junior Advocate, {siteConfig.court}. Practicing since {siteConfig.since}.
          </p>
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
