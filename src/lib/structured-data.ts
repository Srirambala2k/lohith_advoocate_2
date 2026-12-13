import { practiceAreas } from "@/lib/constants/practice-areas";
import { siteConfig } from "@/lib/constants/site-config";

export const attorneyStructuredData = {
  "@context": "https://schema.org",
  "@type": ["Attorney", "LegalService"],
  "@id": `${siteConfig.url}/#attorney`,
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
  geo: {
    "@type": "GeoCoordinates",
    latitude: siteConfig.geo.latitude,
    longitude: siteConfig.geo.longitude,
  },
  areaServed: [
    { "@type": "City", name: siteConfig.address.city },
    ...siteConfig.serviceAreas.map((area) => ({
      "@type": "Place" as const,
      name: area,
    })),
  ],
  knowsAbout: practiceAreas.map((area) => area.title),
  sameAs: [siteConfig.instagramUrl, siteConfig.linkedinUrl],
  founder: {
    "@type": "Person",
    name: siteConfig.fullName,
  },
};
