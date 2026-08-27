export const site = {
  name: "Soundline",
  domain: "soundline.co",
  url: "https://soundline.co",
  tagline: "Depth-of-intent scoring for B2B revenue teams",
  description:
    "Soundline reads every buying signal across product, web, and CRM, then tells your team which accounts actually have depth - and which are just noise.",
  email: "sounding@soundline.co",
  phone: "+1 (415) 555-0182",
  address: ["Pier 38, Suite 210", "San Francisco, CA 94107"],
  social: [
    { label: "LinkedIn", href: "https://www.linkedin.com/company/soundline" },
    { label: "X", href: "https://x.com/soundline" },
    { label: "GitHub", href: "https://github.com/soundline" },
  ],
} as const;

export type NavLink = {
  label: string;
  href: string;
  description?: string;
};

export const primaryNav: NavLink[] = [
  { label: "Solutions", href: "/solutions" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
];

export const footerNav: { title: string; links: NavLink[] }[] = [
  {
    title: "Platform",
    links: [
      { label: "Signal capture", href: "/solutions#capture" },
      { label: "Depth scoring", href: "/solutions#scoring" },
      { label: "Routing and handoff", href: "/solutions#routing" },
      { label: "Revenue reporting", href: "/solutions#reporting" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Customer work", href: "/work" },
      { label: "Northmark case study", href: "/work/northmark-logistics" },
      { label: "Book a demo", href: "/demo" },
    ],
  },
];
