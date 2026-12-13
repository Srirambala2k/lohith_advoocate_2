const officeAddress =
  "W59Q+CC5, Second Floor, Krishna Tower, Velacherry Main Road, Bharath St, Pushpa Nagar, Medavakkam, Chennai, Tamil Nadu 600100";

export const siteConfig = {
  name: "Advocate Lohith",
  fullName: "Advocate Lohith Raguraman",
  title:
    "Advocate Lohith Raguraman | Lawyer in Medavakkam, Velachery, Selaiyur & Tambaram | Madras High Court",
  description:
    "Advocate & Madras High Court lawyer with a law office on Velachery Main Road, Medavakkam, Chennai — serving Tambaram, Selaiyur, Camp Road, Sembakkam, Pallikaranai and Velachery in criminal cases & bail, civil and property disputes, divorce, family, consumer and registration matters.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://advocatelohith.com",
  phone: "+91 99620 01848",
  phoneHref: "tel:+919962001848",
  email: "lohithraghuraman@gmail.com",
  whatsappHref: "https://wa.me/919962001848",
  whatsappNotifyNumber: "+919962001848",
  instagramUrl: "https://www.instagram.com/lohith_advocate/",
  linkedinUrl: "https://www.linkedin.com/in/lohith-raguraman-a84162217/",
  address: {
    line1: "W59Q+CC5, Second Floor, Krishna Tower",
    line2: "Velacherry Main Road, Bharath St, Pushpa Nagar",
    line3: "Medavakkam, Chennai, Tamil Nadu 600100",
    full: officeAddress,
    city: "Chennai",
    state: "Tamil Nadu",
    postalCode: "600100",
    country: "IN",
  },
  court: "Madras High Court",
  since: "2023",
  education: "LLB, SRM IST Chennai (2017–2023)",
  // Localities spanning all of Chennai — used in local SEO copy and structured
  // data so the site targets the whole city, not just areas near the office.
  serviceAreas: [
    "Medavakkam",
    "Velachery",
    "Selaiyur",
    "Camp Road",
    "Tambaram",
    "East Tambaram",
    "Sembakkam",
    "Rajakilpakkam",
    "Madambakkam",
    "Jalladianpet",
    "Kovilambakkam",
    "Pallikaranai",
    "Madipakkam",
    "Keelkattalai",
    "Chitlapakkam",
    "Sholinganallur",
    "Adyar",
    "Perungudi",
    "T. Nagar",
    "Mylapore",
    "Nungambakkam",
    "Anna Nagar",
    "Vadapalani",
    "Guindy",
    "Porur",
    "Ambattur",
    "Perambur",
  ],
  // Approximate coordinates for the Medavakkam locality — swap for the exact
  // Google Business Profile pin once the listing is created and verified.
  geo: {
    latitude: 12.9172,
    longitude: 80.1929,
  },
  mapsEmbedUrl:
    process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL ||
    `https://www.google.com/maps?q=${encodeURIComponent(officeAddress)}&output=embed`,
  mapsDirectionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(officeAddress)}`,
} as const;
