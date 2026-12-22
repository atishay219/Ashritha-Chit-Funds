export interface SampleBranch {
  id: string;
  name: string;
  area: string;
  isSample: true;
  statusLabel: string;
  addressNote: string;
  contactNote: string;
  hoursNote: string;
  services: string[];
}

export const SAMPLE_BRANCHES: SampleBranch[] = [
  {
    id: "sample-branch-central",
    name: "Sample Branch — Central Area",
    area: "Central Area",
    isSample: true,
    statusLabel: "Fictional Sample Entry",
    addressNote:
      "Sample placeholder only — official street address to be verified prior to publication.",
    contactNote:
      "Sample placeholder only — verified telephone and email details to be published after approval.",
    hoursNote: "Illustrative hours: Monday to Saturday, standard business hours (to be confirmed).",
    services: [
      "General information inquiries",
      "Existing-member documentation guidance",
      "Visit checklist discussions",
    ],
  },
  {
    id: "sample-branch-east",
    name: "Sample Branch — East Area",
    area: "East Area",
    isSample: true,
    statusLabel: "Fictional Sample Entry",
    addressNote:
      "Sample placeholder only — official street address to be verified prior to publication.",
    contactNote:
      "Sample placeholder only — verified telephone and email details to be published after approval.",
    hoursNote: "Illustrative hours: Monday to Saturday, standard business hours (to be confirmed).",
    services: [
      "General information inquiries",
      "Agreement & disclosure review support",
      "Grievance & support escalation guidance",
    ],
  },
];
