export interface ChecklistQuestion {
  id: string;
  text: string;
  source: "predefined" | "faq";
  category?: string;
}

export const PREDEFINED_CHECKLIST_QUESTIONS: ChecklistQuestion[] = [
  {
    id: "pre-1",
    text: "What are the verified registration details and governing agreement terms for Ashritha Chit Funds?",
    source: "predefined",
    category: "Documents and agreements",
  },
  {
    id: "pre-2",
    text: "How are the scheduled monthly contributions, due dates, and payment methods documented?",
    source: "predefined",
    category: "Contributions",
  },
  {
    id: "pre-3",
    text: "How does the selection process work under the written agreement, and how are results recorded?",
    source: "predefined",
    category: "Selection process",
  },
  {
    id: "pre-4",
    text: "What is the distinction between gross amount, any applicable deductions, and my continuing payment obligations?",
    source: "predefined",
    category: "Continuing obligations",
  },
  {
    id: "pre-5",
    text: "What are the official, verified contact channels for ongoing member assistance or grievance resolution?",
    source: "predefined",
    category: "Customer assistance",
  },
];
