const officeAddress =
  "W59Q+CC5, Second Floor, Krishna Tower, Velacherry Main Road, Bharath St, Pushpa Nagar, Medavakkam, Chennai, Tamil Nadu 600100";

export const siteConfig = {
  name: "Advocate Lohith",
  fullName: "Advocate Lohith Raguraman",
  title: "Advocate Lohith Raguraman | Madras High Court Lawyer, Chennai",
  description:
    "Madras High Court lawyer based in Medavakkam, Chennai — handling criminal defense, civil law, divorce, consumer, family law, and registration services.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://advocatelohith.com",
  phone: "+91 99620 01848",
  phoneHref: "tel:+919962001848",
  email: "lohithraghuraman@gmail.com",
  whatsappHref: "https://wa.me/919962001848",
  whatsappNotifyNumber: "+919600072013",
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
    "Pallikaranai",
    "Sholinganallur",
    "Adyar",
    "Tambaram",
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
