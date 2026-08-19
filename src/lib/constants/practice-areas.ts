import {
  Scale,
  Gavel,
  HeartCrack,
  ShieldCheck,
  Users,
  Briefcase,
  Stamp,
  type LucideIcon,
} from "lucide-react";

export type PracticeAreaSlug =
  | "civil-law"
  | "criminal-defense"
  | "divorce"
  | "consumer"
  | "family-law"
  | "legal-consulting"
  | "registration-services";

export interface PracticeArea {
  slug: PracticeAreaSlug;
  title: string;
  icon: LucideIcon;
  summary: string;
  longDescription: string;
  details: string[];
}

export const practiceAreas: PracticeArea[] = [
  {
    slug: "civil-law",
    title: "Civil Law",
    icon: Scale,
    summary:
      "Comprehensive representation in civil disputes, property matters, and proceedings before the Madras High Court and subordinate courts.",
    longDescription:
      "Civil cases cover disputes between individuals, families, or businesses that don't involve criminal charges — property disagreements, unpaid dues, breach of contract, and similar matters. These cases are filed and heard in civil courts, and a civil suit in Tamil Nadu typically starts in the subordinate courts before any appeal or writ proceeding reaches the Madras High Court. Advocate Lohith Raguraman represents clients through every stage of a civil matter, from drafting the plaint to representing them at trial, appeal, and writ proceedings where needed.",
    details: [
      "Property & title disputes",
      "Partition & injunction suits",
      "Recovery & contract disputes",
      "Civil appeals & writ proceedings",
    ],
  },
  {
    slug: "criminal-defense",
    title: "Criminal Defense",
    icon: Gavel,
    summary:
      "Representation and defense for criminal matters before the Madras High Court and subordinate courts.",
    longDescription:
      "Being named in a criminal complaint or FIR is stressful, and the first steps taken — or not taken — often shape how the case unfolds. Advocate Lohith Raguraman represents clients at every stage of a criminal matter, from the police station and magistrate court through to trial and appeal before the Madras High Court, with a focus on clear communication about what to expect at each hearing.",
    details: [
      "Bail applications and anticipatory bail",
      "Trial defense and appeals",
      "FIR quashing petitions",
    ],
  },
  {
    slug: "divorce",
    title: "Divorce Law",
    icon: HeartCrack,
    summary:
      "Sensitive, discreet handling of divorce proceedings, mutual consent filings, and settlements.",
    longDescription:
      "Divorce proceedings in India can move quickly when both spouses agree, or take considerably longer when they don't. Advocate Lohith Raguraman handles both mutual consent and contested divorce filings before the family courts in Chennai, working to keep the process as clear and discreet as possible while representing each client's interests in settlement and alimony discussions.",
    details: [
      "Mutual consent divorce",
      "Contested divorce proceedings",
      "Alimony and settlement negotiation",
    ],
  },
  {
    slug: "consumer",
    title: "Consumer Law",
    icon: ShieldCheck,
    summary:
      "Consumer complaint filings and representation before Consumer Disputes Redressal Commissions.",
    longDescription:
      "From a defective product to a service provider that didn't deliver what was promised, consumer disputes are handled by a dedicated set of commissions separate from the regular civil courts. Advocate Lohith Raguraman prepares and files consumer complaints and represents clients before the District and State Consumer Disputes Redressal Commissions serving Chennai.",
    details: [
      "Deficiency of service claims",
      "Product liability complaints",
      "E-commerce and banking disputes",
    ],
  },
  {
    slug: "family-law",
    title: "Family Law",
    icon: Users,
    summary:
      "Guidance through custody, maintenance, succession, and other family legal matters.",
    longDescription:
      "Family legal matters — custody arrangements, maintenance claims, or dividing an inheritance — usually involve people who will still need to be in each other's lives afterward, which calls for a measured approach. Advocate Lohith Raguraman advises and represents clients in custody, guardianship, maintenance, and succession matters before the family and civil courts in Chennai.",
    details: [
      "Child custody and guardianship",
      "Maintenance and alimony",
      "Succession and inheritance disputes",
    ],
  },
  {
    slug: "legal-consulting",
    title: "Legal Consulting",
    icon: Briefcase,
    summary:
      "Advisory support for individuals and businesses navigating legal risk and documentation.",
    longDescription:
      "Not every legal need ends up in court — a contract that needs reviewing before it's signed, a notice that needs a proper legal response, or general compliance questions a small business runs into. Advocate Lohith Raguraman provides advisory support to individuals and businesses in and around Chennai on these matters, aiming to catch issues before they turn into disputes.",
    details: [
      "Contract review and drafting",
      "Legal notices and compliance",
      "General legal advisory",
    ],
  },
  {
    slug: "registration-services",
    title: "Registration Services",
    icon: Stamp,
    summary:
      "Professional assistance with property and document registration, ensuring proper documentation and a smooth registration process.",
    longDescription:
      "Registering a sale, gift, or settlement deed involves precise documentation, and errors at this stage can create disputes years later. Advocate Lohith Raguraman assists clients with drafting and verifying property documents, preparing agreements for registration, and guiding them through the process at the Sub-Registrar Office — aiming to get it right the first time.",
    details: [
      "Sale, gift & settlement deed registration",
      "Property document verification",
      "Registration of agreements & legal documents",
      "Guidance before Sub-Registrar Offices",
    ],
  },
];
