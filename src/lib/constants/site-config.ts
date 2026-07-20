export const siteConfig = {
  name: "Advocate Lohith",
  fullName: "Advocate Lohith Raguraman",
  title: "Advocate Lohith | Madras High Court Advocate, Chennai",
  description:
    "Advocate Lohith Raguraman is a practicing advocate at the Madras High Court, Chennai, handling criminal defense, divorce, consumer, family law, and legal consulting matters.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://advocatelohith.com",
  phone: "+91 99620 01848",
  phoneHref: "tel:+919962001848",
  email: "contact@advocatelohith.com",
  whatsappHref: "https://wa.me/919962001848",
  whatsappNotifyNumber: "+919600072013",
  address: {
    line1: "W59Q+CC5, Second Floor, Krishna Tower",
    line2: "Velacherry Main Road, Bharath St, Pushpa Nagar",
    line3: "Medavakkam, Chennai, Tamil Nadu 600100",
    full: "W59Q+CC5, Second Floor, Krishna Tower, Velacherry Main Road, Bharath St, Pushpa Nagar, Medavakkam, Chennai, Tamil Nadu 600100",
  },
  court: "Madras High Court",
  since: "2023",
  education: "LLB, SRM IST Chennai (2017–2023)",
  mapsEmbedUrl: process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL || "",
} as const;
