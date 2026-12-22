export type FaqCategory =
  | "General information"
  | "Joining terminology"
  | "Contributions"
  | "Selection process"
  | "Discounts and deductions"
  | "Continuing obligations"
  | "Documents and agreements"
  | "Customer assistance";

export const FAQ_CATEGORIES: FaqCategory[] = [
  "General information",
  "Joining terminology",
  "Contributions",
  "Selection process",
  "Discounts and deductions",
  "Continuing obligations",
  "Documents and agreements",
  "Customer assistance",
];

export interface FaqItem {
  id: string;
  category: FaqCategory;
  question: string;
  answer: string;
  relatedLink?: {
    label: string;
    href: string;
  };
}

export interface GlossaryTerm {
  id: string;
  term: string;
  definition: string;
  relatedHref?: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "faq-what-is-chit-fund",
    category: "General information",
    question: "What is a chit fund?",
    answer:
      "A chit fund is a structured group arrangement in which a defined number of subscribers agree to contribute fixed amounts at regular intervals over an agreed term. In each period, one subscriber is selected according to the agreement's rules.",
    relatedLink: { label: "Explore How Chit Funds Work", href: "/how-it-works" },
  },
  {
    id: "faq-purpose-of-website",
    category: "General information",
    question: "Does this website offer online enrolment or live schemes?",
    answer:
      "No. This website is an informational corporate resource for Ashritha Chit Funds (Part of Ashritha Group). It does not accept online enrolments, payments, KYC uploads, or live bidding, and all financial figures shown are fictional educational illustrations.",
    relatedLink: { label: "Read Disclosures", href: "/disclosures" },
  },
  {
    id: "faq-subscriber-vs-ticket",
    category: "Joining terminology",
    question: "What is the difference between a subscriber and a ticket?",
    answer:
      "A subscriber is the participant who enters into the chit agreement. A ticket is the individual unit of participation within the chit group. Each ticket carries its own scheduled contribution and single-time selection eligibility.",
    relatedLink: { label: "View Walkthrough", href: "/how-it-works" },
  },
  {
    id: "faq-prized-vs-non-prized",
    category: "Joining terminology",
    question: "What do 'prized' and 'non-prized' subscriber mean?",
    answer:
      "A non-prized subscriber is a participant who has not yet been selected in the current chit cycle. Once a subscriber is selected in a period under the agreement, that ticket becomes a prized ticket for the remainder of the term.",
  },
  {
    id: "faq-monthly-contribution",
    category: "Contributions",
    question: "How is the monthly contribution determined in an illustration?",
    answer:
      "In our educational examples, the monthly contribution per ticket is a fixed illustrative amount—such as ₹5,000 in Example A or ₹4,000 in Example B—multiplied by the number of tickets to demonstrate how the gross amount is formed.",
    relatedLink: { label: "Compare Examples", href: "/examples" },
  },
  {
    id: "faq-missed-contribution",
    category: "Contributions",
    question: "Why is timely payment of contributions emphasized?",
    answer:
      "Because each period's pooled amount depends on all participants fulfilling their scheduled contributions, consistent payment across the full term is essential to the operation of any chit agreement.",
  },
  {
    id: "faq-selection-process",
    category: "Selection process",
    question: "How is a subscriber selected in each period?",
    answer:
      "The selection process is governed strictly by the terms of the written chit agreement, which sets out the rules, schedule, and eligibility criteria for each period.",
    relatedLink: { label: "Step-by-Step Walkthrough", href: "/how-it-works" },
  },
  {
    id: "faq-multiple-selection",
    category: "Selection process",
    question: "Can the same ticket be selected more than once?",
    answer:
      "No. Each ticket is eligible for selection only once during the life of a chit group, though the subscriber must continue paying scheduled contributions until the end of the term.",
  },
  {
    id: "faq-gross-vs-net",
    category: "Discounts and deductions",
    question: "How do gross amount and illustrative net amount differ?",
    answer:
      "The gross amount equals the ticket count multiplied by the monthly contribution per ticket. The illustrative net amount is calculated by subtracting the illustrative discount from the gross amount. They are distinct figures and neither represents a promised payout.",
    relatedLink: { label: "Try Interactive Examples", href: "/examples/example-a" },
  },
  {
    id: "faq-alternative-discount",
    category: "Discounts and deductions",
    question: "What does the alternative discount calculation show?",
    answer:
      "On our example pages, the alternative discount calculation shows half of the original illustrative discount so visitors can observe how a lower discount changes the net illustration.",
  },
  {
    id: "faq-continuing-obligations",
    category: "Continuing obligations",
    question: "Do contributions stop after a ticket is selected?",
    answer:
      "No. Subscribers must continue paying their scheduled contributions for every remaining period of the agreement. Actual customer payment obligations span the full duration of the agreement.",
    relatedLink: { label: "Read About Obligations", href: "/how-it-works" },
  },
  {
    id: "faq-documents-to-review",
    category: "Documents and agreements",
    question: "What should a visitor review before entering any chit agreement?",
    answer:
      "Visitors should review the complete written chit agreement, payment schedule, applicable rules, official disclosures, and verified company contact details. Our Visit Checklist helps you prepare specific questions before speaking with a representative.",
    relatedLink: { label: "Open Visit Checklist", href: "/visit-checklist" },
  },
  {
    id: "faq-customer-assistance",
    category: "Customer assistance",
    question: "How can I prepare for a branch visit or support inquiry?",
    answer:
      "You can add questions directly from this FAQ page to your Visit Checklist, print or copy your list, and consult the Customer Support and Branch Directory pages for informational guidance.",
    relatedLink: { label: "Customer Support", href: "/support" },
  },
];

export const GLOSSARY_TERMS: GlossaryTerm[] = [
  {
    id: "glossary-chit-agreement",
    term: "Chit Agreement",
    definition:
      "The formal written contract setting out the group size, duration, contribution schedule, selection rules, and obligations of all parties.",
  },
  {
    id: "glossary-gross-amount",
    term: "Gross Amount",
    definition:
      "The nominal total for a period calculated as ticket count × monthly contribution per ticket, before any discount or deduction.",
    relatedHref: "/examples",
  },
  {
    id: "glossary-illustrative-discount",
    term: "Illustrative Discount",
    definition:
      "A fictional teaching figure subtracted from the gross amount in educational examples to demonstrate how a net illustration is derived.",
    relatedHref: "/examples",
  },
  {
    id: "glossary-net-illustration",
    term: "Illustrative Net Amount",
    definition:
      "The educational figure obtained by subtracting the illustrative discount from the gross amount; distinct from total payment obligations.",
    relatedHref: "/examples",
  },
  {
    id: "glossary-subscriber",
    term: "Subscriber",
    definition:
      "An individual or participant who agrees to the terms of a chit agreement and holds one or more tickets.",
    relatedHref: "/how-it-works",
  },
  {
    id: "glossary-ticket",
    term: "Ticket",
    definition:
      "A single unit of participation in a chit group, carrying one scheduled contribution per period and one selection opportunity.",
    relatedHref: "/how-it-works",
  },
  {
    id: "glossary-continuing-obligation",
    term: "Continuing Obligation",
    definition:
      "The ongoing requirement for every subscriber—including selected subscribers—to pay scheduled contributions through the final period.",
    relatedHref: "/how-it-works",
  },
];
