export interface WalkthroughStep {
  id: string;
  stepNumber: number;
  title: string;
  concept: string;
  summary: string;
  explanation: string;
  keyDistinction: string;
}

export const WALKTHROUGH_STEPS: WalkthroughStep[] = [
  {
    id: "introduction",
    stepNumber: 1,
    title: "Introduction to Chit Funds",
    concept: "Group arrangement",
    summary:
      "A chit fund is a structured arrangement where a defined group of subscribers agree to contribute fixed amounts at regular intervals over a set duration.",
    explanation:
      "Each participant agrees to the terms of a formal chit agreement. Across the agreed number of periods, the pooled contributions form the basis of each period's gross amount, which is allocated to one selected subscriber per period according to the agreement.",
    keyDistinction:
      "A chit fund is neither a bank deposit nor an investment product with guaranteed returns; it is a contractual group arrangement.",
  },
  {
    id: "subscriber-and-ticket",
    stepNumber: 2,
    title: "Subscriber & Ticket",
    concept: "Participation unit",
    summary:
      "A subscriber is a participant who enters the agreement, and a ticket represents a single unit of participation in the group.",
    explanation:
      "The total number of tickets in a chit group typically matches the number of periods (for example, 20 tickets across 20 months in an educational illustration). A subscriber holding one ticket commits to one unit of monthly contribution and is eligible for selection once during the term.",
    keyDistinction:
      "Holding a ticket carries both eligibility for selection and an ongoing obligation to pay every scheduled contribution.",
  },
  {
    id: "monthly-contribution",
    stepNumber: 3,
    title: "Monthly Contribution",
    concept: "Scheduled payment",
    summary:
      "Each subscriber pays a scheduled monthly contribution per ticket for every period of the chit agreement.",
    explanation:
      "In an educational illustration with 20 tickets and a ₹5,000 monthly contribution per ticket, the combined scheduled contribution across all tickets equals ₹1,00,000 for that period. Payment schedules, due dates, and any adjustments are governed strictly by the written agreement.",
    keyDistinction:
      "Monthly contributions are ongoing contractual obligations, not one-time fees.",
  },
  {
    id: "selection-process",
    stepNumber: 4,
    title: "Selection Process Under the Agreement",
    concept: "Allocation mechanism",
    summary:
      "In each period, one non-prized subscriber is selected to receive the period's allocation according to the rules stated in the agreement.",
    explanation:
      "Depending on the specific terms of a chit agreement, selection may occur through a transparent auction, draw of lots, or another agreed procedure. Once a ticket has been selected in a period, it cannot be selected again in future periods.",
    keyDistinction:
      "Selection determines the timing of receipt within the group cycle; it does not end the subscriber's obligation to contribute.",
  },
  {
    id: "gross-amount",
    stepNumber: 5,
    title: "Gross Amount",
    concept: "Ticket count × Monthly contribution",
    summary:
      "The gross amount is the total nominal pool value calculated by multiplying the ticket count by the monthly contribution per ticket.",
    explanation:
      "For example, 20 tickets × ₹5,000 per ticket produces a gross amount of ₹1,00,000. This figure serves as the baseline reference for the group's size in educational illustrations.",
    keyDistinction:
      "The gross amount is a reference total before any illustrative discount or applicable agreement deductions—it is not the net amount received.",
  },
  {
    id: "discount",
    stepNumber: 6,
    title: "Discount",
    concept: "Illustrative reduction",
    summary:
      "The discount is the difference between the gross amount and the net amount in a given period's illustration.",
    explanation:
      "In educational examples, an illustrative discount (such as ₹12,000 on a ₹1,00,000 gross amount) demonstrates how a reduction affects the net illustration. In real agreements, how discounts or foreman-related items are determined is specified in the governing documentation.",
    keyDistinction:
      "An illustrative discount shown on this website is a fictional teaching figure, not a fixed rate or promise.",
  },
  {
    id: "net-amount",
    stepNumber: 7,
    title: "Net Amount",
    concept: "Gross − Illustrative discount",
    summary:
      "The illustrative net amount is the figure remaining after subtracting the illustrative discount from the gross amount.",
    explanation:
      "Using Example A, subtracting an illustrative discount of ₹12,000 from a gross amount of ₹1,00,000 yields an illustrative net amount of ₹88,000. Actual disbursed amounts under any real agreement may also be subject to verified terms, documentation, and statutory requirements.",
    keyDistinction:
      "Net illustration is a single-period figure and must not be confused with total cumulative payments or guaranteed outcomes.",
  },
  {
    id: "continuing-obligations",
    stepNumber: 8,
    title: "Continuing Obligations",
    concept: "Full-term commitment",
    summary:
      "Every subscriber remains responsible for paying scheduled contributions for the entire duration of the chit agreement, even after being selected.",
    explanation:
      "Receiving a net amount in an earlier period does not conclude participation. Subscribers who have been selected must continue making their scheduled payments until the final period so that every remaining subscriber can complete the cycle.",
    keyDistinction:
      "Actual customer payment obligations span the full agreement term and remain separate from any single-period gross or net illustration.",
  },
];
