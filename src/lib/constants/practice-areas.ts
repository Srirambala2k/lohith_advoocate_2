import {
  Gavel,
  HeartCrack,
  ShieldCheck,
  Users,
  Briefcase,
  type LucideIcon,
} from "lucide-react";

export type PracticeAreaSlug =
  | "criminal_defense"
  | "divorce"
  | "consumer"
  | "family_law"
  | "legal_consulting";

export interface PracticeArea {
  slug: PracticeAreaSlug;
  title: string;
  icon: LucideIcon;
  summary: string;
  details: string[];
}

export const practiceAreas: PracticeArea[] = [
  {
    slug: "criminal_defense",
    title: "Criminal Defense",
    icon: Gavel,
    summary:
      "Representation and defense for criminal matters before the Madras High Court and subordinate courts.",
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
    details: [
      "Deficiency of service claims",
      "Product liability complaints",
      "E-commerce and banking disputes",
    ],
  },
  {
    slug: "family_law",
    title: "Family Law",
    icon: Users,
    summary:
      "Guidance through custody, maintenance, succession, and other family legal matters.",
    details: [
      "Child custody and guardianship",
      "Maintenance and alimony",
      "Succession and inheritance disputes",
    ],
  },
  {
    slug: "legal_consulting",
    title: "Legal Consulting",
    icon: Briefcase,
    summary:
      "Advisory support for individuals and businesses navigating legal risk and documentation.",
    details: [
      "Contract review and drafting",
      "Legal notices and compliance",
      "General legal advisory",
    ],
  },
];
