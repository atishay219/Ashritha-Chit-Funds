export type ExampleSlug = "example-a" | "example-b" | "example-c";

export interface FinancialExample {
  slug: ExampleSlug;
  title: string;
  shortLabel: string;
  summary: string;
  tickets: number;
  months: number;
  monthlyContributionPerTicket: number;
  grossAmount: number;
  illustrativeDiscount: number;
  illustrativeNetAmount: number;
  notes: string[];
}

export const FINANCIAL_EXAMPLES: FinancialExample[] = [
  {
    slug: "example-a",
    title: "Example A — 20-Month Educational Illustration",
    shortLabel: "Example A",
    summary:
      "A fictional 20-ticket, 20-month educational illustration with a ₹5,000 monthly contribution per ticket.",
    tickets: 20,
    months: 20,
    monthlyContributionPerTicket: 5000,
    grossAmount: 100000,
    illustrativeDiscount: 12000,
    illustrativeNetAmount: 88000,
    notes: [
      "This illustration is fictional and designed solely to show how gross amount, illustrative discount, and net illustration relate.",
      "Actual customer payment obligations continue across the full duration of an agreement and are distinct from any single-period net illustration.",
    ],
  },
  {
    slug: "example-b",
    title: "Example B — 25-Month Educational Illustration",
    shortLabel: "Example B",
    summary:
      "A fictional 25-ticket, 25-month educational illustration with a ₹4,000 monthly contribution per ticket.",
    tickets: 25,
    months: 25,
    monthlyContributionPerTicket: 4000,
    grossAmount: 100000,
    illustrativeDiscount: 10000,
    illustrativeNetAmount: 90000,
    notes: [
      "Although Example B shares the same ₹1,00,000 gross amount as Example A, the ticket count, duration, and monthly contribution differ.",
      "Illustrative figures do not represent an available product, offered scheme, or promised payout.",
    ],
  },
  {
    slug: "example-c",
    title: "Example C — Higher-Contribution Illustration",
    shortLabel: "Example C",
    summary:
      "A fictional 20-ticket, 20-month educational illustration with a ₹10,000 monthly contribution per ticket.",
    tickets: 20,
    months: 20,
    monthlyContributionPerTicket: 10000,
    grossAmount: 200000,
    illustrativeDiscount: 24000,
    illustrativeNetAmount: 176000,
    notes: [
      "Example C illustrates how doubling the monthly contribution per ticket scales the gross figure while keeping the 20-month structure.",
      "Any applicable charges, deductions, or terms in a real agreement depend strictly on verified documentation.",
    ],
  },
];

export function getExampleBySlug(slug: string): FinancialExample | undefined {
  return FINANCIAL_EXAMPLES.find((item) => item.slug === slug);
}

export const EXAMPLE_DISCLAIMER =
  "All financial examples on this website are fictional educational illustrations. They are not available schemes, offers, or promised payouts. Gross amount, illustrative net amount, and actual customer payment obligations are distinct concepts.";
