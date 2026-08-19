import type { PracticeAreaSlug } from "@/lib/constants/practice-areas";

export type BlogBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string }
  | { type: "list"; items: string[] };

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  practiceArea: PracticeAreaSlug;
  publishedAt: string;
  body: BlogBlock[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: "what-happens-when-you-file-a-civil-suit",
    title: "What Actually Happens When You File a Civil Suit in Chennai",
    excerpt:
      "A plain-English walkthrough of how a civil case moves from filing to judgment — and why most take longer than people expect.",
    practiceArea: "civil-law",
    publishedAt: "2026-06-02",
    body: [
      {
        type: "paragraph",
        text: "Most people's first civil case is also their first time inside a courtroom, and the process rarely looks like what's on TV. Here's what actually happens, in the order it happens, for a typical civil suit filed in Chennai.",
      },
      { type: "heading", text: "1. The plaint is filed" },
      {
        type: "paragraph",
        text: "Every civil case starts with a plaint — a written document laying out who you are, what happened, and what relief you're asking the court for (money, a property title, an injunction, and so on). This is filed in the civil court that has jurisdiction, which for most disputes in Chennai means the appropriate subordinate court based on where the property or defendant is located.",
      },
      { type: "heading", text: "2. Summons and the defendant's response" },
      {
        type: "paragraph",
        text: "The court issues a summons to the other party, who then has an opportunity to file a written statement responding to your claims. This back-and-forth alone can take a few months, especially if the defendant is difficult to serve.",
      },
      { type: "heading", text: "3. Framing of issues and evidence" },
      {
        type: "paragraph",
        text: "Once both sides have stated their case, the court identifies the actual points of dispute — the 'issues' — and the matter moves into evidence: documents, witness statements, and cross-examination. This stage is usually the longest part of a civil suit.",
      },
      { type: "heading", text: "4. Arguments and judgment" },
      {
        type: "paragraph",
        text: "After evidence is complete, both sides argue their case and the court passes judgment. Depending on the outcome, either side may have the right to appeal, which can take the matter further — sometimes up to the Madras High Court.",
      },
      {
        type: "paragraph",
        text: "Realistically, a civil suit can take anywhere from under a year to several years depending on complexity and how contested it is. The most useful thing a client can do early on is gather every relevant document — sale deeds, agreements, receipts, correspondence — before the first hearing, since incomplete paperwork is the single biggest cause of delay.",
      },
    ],
  },
  {
    slug: "received-an-fir-what-to-do-first",
    title: "Received an FIR? Here's What to Do in the First 48 Hours",
    excerpt:
      "Being named in an FIR is stressful, and the first two days often shape how the rest of the case unfolds. A practical checklist.",
    practiceArea: "criminal-defense",
    publishedAt: "2026-06-16",
    body: [
      {
        type: "paragraph",
        text: "Finding out you've been named in a First Information Report (FIR) is unsettling, and it's easy to either panic or do nothing — both make things harder later. Here's a practical, level-headed sequence for the first two days.",
      },
      { type: "heading", text: "Get a copy of the FIR" },
      {
        type: "paragraph",
        text: "You are entitled to a copy of the FIR filed against you. Most FIRs are also uploaded to the Tamil Nadu Police website within 24 hours of registration, so this is usually the fastest way to get the exact wording of the allegations — which matters, because your defense strategy depends heavily on what's actually alleged versus what you've heard secondhand.",
      },
      { type: "heading", text: "Do not ignore a police summons" },
      {
        type: "paragraph",
        text: "Skipping a summons doesn't make the matter go away — it usually escalates it. If you're called in for questioning, it's worth having a lawyer review the notice and, where appropriate, be present or reachable during the process.",
      },
      { type: "heading", text: "Understand whether the offense is bailable" },
      {
        type: "paragraph",
        text: "Whether the alleged offense is bailable or non-bailable changes what happens next significantly. For non-bailable offenses, anticipatory bail — filed before an arrest happens — is often the most important early step, and timing matters.",
      },
      {
        type: "list",
        items: [
          "Preserve any evidence that supports your side (messages, call records, CCTV timing, witnesses)",
          "Avoid discussing the case details publicly or on social media",
          "Don't contact the complainant directly, even to 'clear things up'",
          "Get legal advice before making any statement to the police",
        ],
      },
      {
        type: "paragraph",
        text: "The single biggest mistake people make is waiting too long to involve a lawyer, either out of hope the matter will resolve itself or out of not wanting to 'make it a bigger deal.' Early advice — even a short consultation — usually costs far less than the options that remain once a case has already progressed.",
      },
    ],
  },
  {
    slug: "mutual-consent-vs-contested-divorce",
    title: "Mutual Consent vs. Contested Divorce: What's the Real Difference",
    excerpt:
      "The two paths to divorce in India look very different in timeline, cost, and what's actually required from each spouse.",
    practiceArea: "divorce",
    publishedAt: "2026-07-01",
    body: [
      {
        type: "paragraph",
        text: "\"How long will my divorce take?\" is usually the first question clients ask, and the honest answer is: it depends almost entirely on whether both spouses agree. Here's how the two paths actually differ.",
      },
      { type: "heading", text: "Mutual consent divorce" },
      {
        type: "paragraph",
        text: "When both spouses agree to separate and have worked out terms — alimony, custody if there are children, division of assets — the case moves through family court far faster. Indian law requires a mandatory cooling-off/waiting period between the first and second motions, though courts have discretion to waive it in some circumstances. Filed correctly, a mutual consent divorce can often be resolved within several months.",
      },
      { type: "heading", text: "Contested divorce" },
      {
        type: "paragraph",
        text: "When one spouse doesn't agree, or the terms aren't settled, the case becomes contested. This requires establishing legal grounds — cruelty, desertion, and similar statutory grounds depending on the personal law that applies — and can involve full evidence and cross-examination, similar to a civil trial. Contested matters commonly take a few years, sometimes longer if either side appeals.",
      },
      { type: "heading", text: "What actually determines which path you're on" },
      {
        type: "list",
        items: [
          "Whether both spouses genuinely agree to divorce, not just tolerate the idea",
          "Whether alimony and asset division are already settled or still disputed",
          "Whether there are children involved and custody isn't agreed on",
          "Whether either spouse is likely to change their mind mid-process",
        ],
      },
      {
        type: "paragraph",
        text: "Even in a mutual consent filing, it's worth having the settlement terms reviewed carefully before signing — verbal understandings that aren't properly documented are one of the most common sources of disputes that resurface months later.",
      },
    ],
  },
  {
    slug: "how-to-file-a-consumer-complaint-in-chennai",
    title: "How to File a Consumer Complaint in Chennai (Step by Step)",
    excerpt:
      "From a faulty appliance to a service that never delivered — here's how the consumer complaint process actually works.",
    practiceArea: "consumer",
    publishedAt: "2026-07-15",
    body: [
      {
        type: "paragraph",
        text: "Consumer disputes — a defective product, a service provider who didn't deliver, an e-commerce order gone wrong — are handled by a separate set of commissions, not the regular civil courts, and the process is designed to be more accessible than a typical lawsuit.",
      },
      { type: "heading", text: "Step 1: Try to resolve it directly first" },
      {
        type: "paragraph",
        text: "Courts and commissions generally expect you to have made a genuine attempt to resolve the issue with the seller or service provider first. Keep a written record of this — emails, chat logs, or a formal legal notice — since it becomes part of your evidence later.",
      },
      { type: "heading", text: "Step 2: Determine where to file" },
      {
        type: "paragraph",
        text: "Depending on the value of the claim, a consumer complaint is filed before the District Consumer Disputes Redressal Commission, the State Commission, or the National Commission. Most individual consumer complaints in Chennai are filed at the district level.",
      },
      { type: "heading", text: "Step 3: File the complaint with supporting documents" },
      {
        type: "list",
        items: [
          "Proof of purchase (invoice, receipt, order confirmation)",
          "Any warranty or service agreement",
          "Communication showing you attempted to resolve it",
          "A clear statement of the loss or deficiency and what you're seeking",
        ],
      },
      { type: "heading", text: "Step 4: Hearings and resolution" },
      {
        type: "paragraph",
        text: "Consumer commissions are meant to move faster than civil courts, though in practice timelines vary with how contested the matter is. Many cases resolve through a hearing process without the same length of trial a full civil suit would involve.",
      },
      {
        type: "paragraph",
        text: "The details that most affect the outcome are usually the ones people don't think to keep — timestamps on messages, the exact wording of a warranty, whether a complaint was raised within any deadline stated in the terms. Reviewing these with a lawyer before filing, rather than after a commission asks for them, tends to make the difference.",
      },
    ],
  },
  {
    slug: "child-custody-what-courts-look-at",
    title: "Child Custody in India: What Courts Actually Look At",
    excerpt:
      "Custody decisions aren't automatic in favor of either parent — here's what actually weighs on the court's decision.",
    practiceArea: "family-law",
    publishedAt: "2026-07-29",
    body: [
      {
        type: "paragraph",
        text: "A common misconception is that custody automatically goes to the mother, or that it's split evenly by default. In practice, Indian family courts are guided by one overriding standard: the welfare of the child, not the convenience or preference of either parent.",
      },
      { type: "heading", text: "What 'welfare of the child' actually covers" },
      {
        type: "list",
        items: [
          "The child's age, and for older children, their own expressed preference",
          "Each parent's ability to provide a stable home, financially and emotionally",
          "Continuity — keeping the child in a familiar school, city, and social environment where possible",
          "Each parent's conduct and involvement in the child's upbringing so far",
          "Any history of neglect or risk to the child's safety",
        ],
      },
      { type: "heading", text: "Custody isn't always all-or-nothing" },
      {
        type: "paragraph",
        text: "Courts can and do order arrangements short of sole custody — joint custody, visitation rights, or guardianship arrangements that let both parents remain meaningfully involved. What's ordered depends heavily on the specifics of the family, not a fixed formula.",
      },
      { type: "heading", text: "What actually helps a custody case" },
      {
        type: "paragraph",
        text: "Courts respond to evidence of stability and involvement, not just arguments about it. School records, medical care history, and a consistent presence in the child's daily life carry more weight than character claims about the other parent. Where possible, resolving custody terms through mediation or mutual agreement — rather than a fully contested hearing — is usually less disruptive for the child and faster for both parents.",
      },
    ],
  },
  {
    slug: "legal-documents-every-small-business-needs",
    title: "5 Legal Documents Every Small Business in Chennai Should Have",
    excerpt:
      "Most legal disputes businesses run into are preventable — usually the missing piece is one of these five documents.",
    practiceArea: "legal-consulting",
    publishedAt: "2026-08-05",
    body: [
      {
        type: "paragraph",
        text: "Most legal problems small businesses run into weren't inevitable — they usually trace back to a document that was never signed, or a clause that was assumed rather than written down. Here are five worth having in place before they're needed.",
      },
      { type: "heading", text: "1. A proper vendor or client contract" },
      {
        type: "paragraph",
        text: "Verbal agreements and WhatsApp confirmations aren't enforceable in the way a signed contract is. A basic contract template covering scope, payment terms, and what happens if either side doesn't deliver prevents most disputes from escalating.",
      },
      { type: "heading", text: "2. A partnership or founders' agreement" },
      {
        type: "paragraph",
        text: "If there's more than one person involved in the business, a written agreement on ownership share, decision-making, and what happens if someone wants to exit avoids some of the most damaging disputes — the ones between people who used to trust each other completely.",
      },
      { type: "heading", text: "3. Employment letters and NDAs" },
      {
        type: "paragraph",
        text: "A clear appointment letter and, where relevant, a non-disclosure agreement protect the business if an employee leaves on bad terms or takes sensitive information with them.",
      },
      { type: "heading", text: "4. A legal notice template, and knowing when to send one" },
      {
        type: "paragraph",
        text: "A properly drafted legal notice is often the step that resolves a dispute before it needs to go to court at all — it signals seriousness and puts the other party on the record.",
      },
      { type: "heading", text: "5. Compliance basics for your business type" },
      {
        type: "paragraph",
        text: "Depending on the nature of the business, this might mean GST registration, shop and establishment licensing, or sector-specific compliance. Missing these doesn't just risk penalties — it can undermine your position if a dispute ever ends up before a court or commission.",
      },
      {
        type: "paragraph",
        text: "None of these require a large upfront legal budget — a short advisory session to get the essentials in place is usually enough, and it's considerably cheaper than resolving a dispute that a document would have prevented.",
      },
    ],
  },
];
