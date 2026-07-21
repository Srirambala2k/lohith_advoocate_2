import { siteConfig } from "@/lib/constants/site-config";

export const attorneyStructuredData = {
  "@context": "https://schema.org",
  "@type": "Attorney",
  name: siteConfig.fullName,
  image: `${siteConfig.url}/images/loh_profile.jpg`,
  url: siteConfig.url,
  telephone: siteConfig.phoneHref.replace("tel:", ""),
  email: siteConfig.email,
  description: siteConfig.description,
  address: {
    "@type": "PostalAddress",
    streetAddress: `${siteConfig.address.line1}, ${siteConfig.address.line2}`,
    addressLocality: siteConfig.address.city,
    addressRegion: siteConfig.address.state,
    postalCode: siteConfig.address.postalCode,
    addressCountry: siteConfig.address.country,
  },
  areaServed: {
    "@type": "City",
    name: siteConfig.address.city,
  },
  founder: {
    "@type": "Person",
    name: siteConfig.fullName,
  },
};
