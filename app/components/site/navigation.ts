import { agentRoutes, companyRoutes, services, START_PROJECT, type RouteLink } from "../../content/routes";

export type NavItem = {
  label: string;
  href: string;
  // Items with children open a disclosure panel on click. Hover does nothing.
  children?: RouteLink[];
  // Label for the link at the end of the panel. Defaults to "All <label>".
  allLabel?: string;
};

// Confirmed routes only. The Industries hub and Insights are hidden until real content exists; the poultry page is live
// and sits in the Solutions list.
export const primaryNav: NavItem[] = [
  { label: "Solutions", href: "/services", children: services },
  { label: "AI Agents", href: "/ai-agents", children: agentRoutes, allLabel: "All AI Agents" },
  { label: "Pricing", href: "/pricing" },
  { label: "Company", href: "/about", children: companyRoutes, allLabel: "Company overview" },
];

export const headerCtas = {
  primary: START_PROJECT,
  // No calendar tool yet: Book a Call goes to the phone and email details on the contact page.
  secondary: { label: "Book a Call", href: "/contact#call" },
} as const;

export const footerExploreNav: RouteLink[] = [
  { label: "Solutions", href: "/services" },
  { label: "AI Agents", href: "/ai-agents" },
  { label: "Pricing", href: "/pricing" },
  { label: "SEO Services", href: "/seo-services" },
  { label: "Poultry Farm Software", href: "/industries/poultry-software" },
  { label: "About", href: "/about" },
];

export const legalNav = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
] as const;
