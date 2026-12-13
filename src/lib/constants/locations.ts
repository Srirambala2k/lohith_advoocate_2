/**
 * Localities targeted by the /lawyer-in/[area] landing pages.
 *
 * Each entry carries its own copy so the pages are genuinely about that
 * locality (Google treats near-identical "city swap" pages as doorway pages).
 * The office sits on Velachery Main Road in Medavakkam — the same road that
 * runs Velachery → Medavakkam → Camp Road / Selaiyur → Tambaram.
 */
export interface Location {
  slug: string;
  name: string;
  /** Short phrase describing how clients from here reach the office. */
  route: string;
  /** Locality-specific paragraph shown under the page heading. */
  intro: string;
  /** Slugs of neighbouring localities to cross-link. */
  nearby: string[];
  pincode?: string;
}

export const locations: Location[] = [
  {
    slug: "tambaram",
    name: "Tambaram",
    pincode: "600045",
    route: "a direct drive up Velachery Main Road via Camp Road and Selaiyur",
    intro:
      "Tambaram is one of Chennai's busiest suburbs, and residents here regularly need help with police complaints, bail, land and property disputes, and family matters. Advocate Lohith Raguraman's office on Velachery Main Road is a direct drive from Tambaram through Selaiyur and Camp Road, so clients from East Tambaram, West Tambaram and the areas around Tambaram railway station can meet in person without travelling into the city.",
    nearby: ["east-tambaram", "selaiyur", "camp-road", "chitlapakkam", "rajakilpakkam"],
  },
  {
    slug: "east-tambaram",
    name: "East Tambaram",
    pincode: "600059",
    route: "a short drive via Selaiyur and Camp Road along Velachery Main Road",
    intro:
      "For families and working professionals in East Tambaram, a lawyer close to home saves repeated trips into the city. The office in Medavakkam is reached straight down Velachery Main Road via Selaiyur and Camp Road, making it practical to drop in for document reviews, case discussions and consultations on criminal, civil, divorce and property matters.",
    nearby: ["tambaram", "selaiyur", "camp-road", "rajakilpakkam"],
  },
  {
    slug: "selaiyur",
    name: "Selaiyur",
    pincode: "600073",
    route: "a few minutes down Velachery Main Road",
    intro:
      "Selaiyur sits right on Velachery Main Road, the same road as Advocate Lohith Raguraman's office in Medavakkam. That makes the office one of the closest options for Selaiyur residents looking for an advocate for criminal cases, bail, cheque bounce, property and land disputes, divorce or family matters, as well as for cases that need to go before the Madras High Court.",
    nearby: ["camp-road", "tambaram", "east-tambaram", "sembakkam", "rajakilpakkam"],
  },
  {
    slug: "camp-road",
    name: "Camp Road",
    pincode: "600073",
    route: "a few minutes along Velachery Main Road towards Medavakkam",
    intro:
      "Camp Road is the junction that links Selaiyur, Tambaram and Sembakkam to Velachery Main Road. From Camp Road the office in Medavakkam is only a few minutes away, so residents can easily meet an advocate in person for police and criminal matters, civil suits, property registration, divorce and other family disputes.",
    nearby: ["selaiyur", "sembakkam", "tambaram", "east-tambaram", "rajakilpakkam"],
  },
  {
    slug: "sembakkam",
    name: "Sembakkam",
    pincode: "600073",
    route: "a few minutes along Velachery Main Road",
    intro:
      "Sembakkam lies between Camp Road and Medavakkam on Velachery Main Road, putting it very close to Advocate Lohith Raguraman's office. Residents of Sembakkam can get legal help locally for criminal complaints and bail, civil and property disputes, sale deed and registration work, consumer complaints and family matters.",
    nearby: ["camp-road", "selaiyur", "medavakkam", "madambakkam", "rajakilpakkam"],
  },
  {
    slug: "rajakilpakkam",
    name: "Rajakilpakkam",
    pincode: "600073",
    route: "a short drive via Camp Road and Velachery Main Road",
    intro:
      "Rajakilpakkam is a fast-growing residential area near Camp Road and Madambakkam, where many families are buying land and homes. Advocate Lohith Raguraman helps Rajakilpakkam residents with property title checks, sale deeds and registration, land disputes, as well as criminal, divorce and family cases — all from an office a short drive away.",
    nearby: ["camp-road", "madambakkam", "sembakkam", "selaiyur", "tambaram"],
  },
  {
    slug: "madambakkam",
    name: "Madambakkam",
    pincode: "600126",
    route: "a short drive to Velachery Main Road in Medavakkam",
    intro:
      "Madambakkam residents can reach the Medavakkam office in a short drive, making it a convenient choice for an advocate close to home. Common matters for clients from Madambakkam include property and land disputes, registration of sale deeds and settlement deeds, police complaints, bail and family disputes.",
    nearby: ["rajakilpakkam", "sembakkam", "medavakkam", "camp-road"],
  },
  {
    slug: "medavakkam",
    name: "Medavakkam",
    pincode: "600100",
    route: "right here on Velachery Main Road, Medavakkam",
    intro:
      "Advocate Lohith Raguraman's office is located in Medavakkam itself, at Krishna Tower on Velachery Main Road. For Medavakkam residents this means a local advocate you can walk in to see — for criminal cases and bail, civil and property disputes, divorce and family law, consumer complaints, registration services and Madras High Court matters.",
    nearby: ["jalladianpet", "kovilambakkam", "pallikaranai", "sembakkam", "velachery"],
  },
  {
    slug: "jalladianpet",
    name: "Jalladianpet",
    pincode: "600100",
    route: "minutes away on Velachery Main Road",
    intro:
      "Jalladianpet is right next to Medavakkam on Velachery Main Road, just minutes from Advocate Lohith Raguraman's office. Jalladianpet residents can meet an advocate nearby for criminal and police matters, bail, property disputes, divorce, family and consumer cases.",
    nearby: ["medavakkam", "pallikaranai", "velachery", "kovilambakkam"],
  },
  {
    slug: "kovilambakkam",
    name: "Kovilambakkam",
    pincode: "600117",
    route: "a short drive to Velachery Main Road in Medavakkam",
    intro:
      "Kovilambakkam sits close to Medavakkam, so the office on Velachery Main Road is a short drive for residents. Clients from Kovilambakkam and nearby Keelkattalai come for help with criminal complaints and bail, property and land disputes, divorce and family matters, and document registration.",
    nearby: ["medavakkam", "keelkattalai", "madipakkam", "jalladianpet"],
  },
  {
    slug: "pallikaranai",
    name: "Pallikaranai",
    pincode: "600100",
    route: "a short drive to Velachery Main Road in Medavakkam",
    intro:
      "Pallikaranai, between Velachery and Medavakkam, is a short drive from Advocate Lohith Raguraman's office. Residents and IT professionals in Pallikaranai can get help with criminal and cyber-crime complaints, bail, cheque bounce cases, property disputes, divorce and family matters, without travelling into central Chennai.",
    nearby: ["medavakkam", "velachery", "jalladianpet", "madipakkam"],
  },
  {
    slug: "velachery",
    name: "Velachery",
    pincode: "600042",
    route: "straight down Velachery Main Road towards Medavakkam",
    intro:
      "Velachery is connected to the office directly by Velachery Main Road, which runs from Velachery through Medavakkam towards Selaiyur and Tambaram. Velachery residents can meet Advocate Lohith Raguraman for criminal cases and bail, cyber-crime and cheque bounce complaints, civil and property disputes, divorce, family law and Madras High Court matters.",
    nearby: ["pallikaranai", "madipakkam", "medavakkam", "jalladianpet"],
  },
  {
    slug: "madipakkam",
    name: "Madipakkam",
    pincode: "600091",
    route: "a short drive towards Velachery Main Road in Medavakkam",
    intro:
      "Madipakkam residents can reach the Medavakkam office in a short drive. Advocate Lohith Raguraman helps clients from Madipakkam and the surrounding areas with police complaints, bail, property and land disputes, divorce, child custody and other family matters, consumer complaints and registration work.",
    nearby: ["velachery", "keelkattalai", "kovilambakkam", "pallikaranai"],
  },
  {
    slug: "keelkattalai",
    name: "Keelkattalai",
    pincode: "600117",
    route: "a short drive via Kovilambakkam to Medavakkam",
    intro:
      "Keelkattalai is a short drive from the Medavakkam office through Kovilambakkam. Residents can meet Advocate Lohith Raguraman for criminal and police matters, bail, civil and property disputes, divorce and family law, and Madras High Court cases.",
    nearby: ["kovilambakkam", "madipakkam", "medavakkam"],
  },
  {
    slug: "chitlapakkam",
    name: "Chitlapakkam",
    pincode: "600064",
    route: "a short drive via Selaiyur and Camp Road along Velachery Main Road",
    intro:
      "Chitlapakkam, next to Tambaram and Selaiyur, is a short drive from the office via Camp Road and Velachery Main Road. Residents can get help with property and land disputes, sale deeds and registration, criminal complaints and bail, divorce and family matters.",
    nearby: ["tambaram", "selaiyur", "east-tambaram", "camp-road"],
  },
];

export function getLocation(slug: string) {
  return locations.find((location) => location.slug === slug);
}

/** Case types people search for alongside a locality ("criminal lawyer in X"). */
export const localSearchServices = [
  { label: "Criminal lawyer", slug: "criminal-defense", detail: "FIRs, police complaints, anticipatory and regular bail, cheque bounce (Section 138), and trial defence." },
  { label: "Civil lawyer", slug: "civil-law", detail: "Property and land disputes, recovery suits, injunctions, partition and title disputes." },
  { label: "Divorce lawyer", slug: "divorce", detail: "Mutual consent and contested divorce, maintenance and alimony." },
  { label: "Family lawyer", slug: "family-law", detail: "Child custody, guardianship, domestic violence and succession matters." },
  { label: "Consumer lawyer", slug: "consumer", detail: "Complaints before consumer commissions for defective goods, services and builder delays." },
  { label: "Property registration", slug: "registration-services", detail: "Sale deeds, settlement deeds, gift deeds, power of attorney and title verification." },
  { label: "High Court lawyer", slug: "legal-consulting", detail: "Writ petitions, appeals, quash petitions and bail before the Madras High Court." },
] as const;
