export interface NavLink {
  label: string;
  href: string;
}

export const PRIMARY_NAV_LINKS: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "How it works", href: "/how-it-works" },
  { label: "Examples", href: "/examples" },
  { label: "Questions", href: "/questions" },
  { label: "Branches", href: "/branches" },
];

export const HELP_NAV_LINK: NavLink = {
  label: "Help",
  href: "/support",
};

export const FOOTER_LINKS: NavLink[] = [
  { label: "About", href: "/about" },
  { label: "Customer support", href: "/support" },
  { label: "Visit checklist", href: "/visit-checklist" },
  { label: "Disclosures", href: "/disclosures" },
  { label: "Privacy", href: "/privacy" },
  { label: "Branch information", href: "/branches" },
];
