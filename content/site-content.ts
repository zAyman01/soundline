/* ==========================================================================
   Marketing copy, held as data so pages stay structural and copy stays
   editable in one place.
   ========================================================================== */

export type Metric = {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  label: string;
  note: string;
};

/** Headline proof. Every figure is attributed to a cohort, not floating. */
export const headlineMetrics: Metric[] = [
  {
    value: 1.2,
    decimals: 1,
    suffix: "M",
    label: "Accounts sounded",
    note: "Scored across all customers last quarter",
  },
  {
    value: 47,
    suffix: "%",
    label: "More qualified pipeline",
    note: "Median lift, first two quarters after rollout",
  },
  {
    value: 4,
    suffix: " min",
    label: "To first human touch",
    note: "Median across routed accounts, all customers",
  },
  {
    value: 92,
    suffix: "%",
    label: "Score agreement",
    note: "Depth reading vs. eventual closed-won outcome",
  },
];

/** Compact strip under the hero. */
export const heroProof = [
  { value: "1.2M", label: "accounts sounded last quarter" },
  { value: "68", label: "revenue teams" },
  { value: "4 min", label: "median time to first touch" },
];

/* -------------------------------------------------------------------------- */
/* Problem -> solution                                                         */
/* -------------------------------------------------------------------------- */

export type DriftPair = {
  problem: string;
  problemDetail: string;
  solution: string;
  solutionDetail: string;
};

export const driftPairs: DriftPair[] = [
  {
    problem: "Signals scattered across eight tools",
    problemDetail:
      "Product usage in one warehouse, intent in another, replies in a rep's inbox. Nobody sees the pattern.",
    solution: "One account timeline",
    solutionDetail:
      "Every touch on a single line, reconciled every 90 seconds and readable by anyone on the team.",
  },
  {
    problem: "A lead score nobody defends",
    problemDetail:
      "Points assigned in a workshop two years ago. Sales quietly stopped opening the queue in order.",
    solution: "A depth reading with its reasons",
    solutionDetail:
      "Trained on your own won and lost deals, and it shows the four signals behind every number.",
  },
  {
    problem: "Research before every call",
    problemDetail:
      "Reps spend the first forty minutes of the day reconstructing context that already exists in your systems.",
    solution: "Context arrives with the account",
    solutionDetail:
      "The timeline, the reasons and a suggested opening land in the rep's queue together.",
  },
  {
    problem: "Follow-up decided by whoever is free",
    problemDetail:
      "Best-fit accounts wait in a shared queue behind whatever arrived first. Speed is luck.",
    solution: "Routed by fit, not by queue order",
    solutionDetail:
      "Territory, workload and past win rate decide the owner, and the SLA reassigns anything that stalls.",
  },
];

/* -------------------------------------------------------------------------- */
/* Testimonials                                                                */
/* -------------------------------------------------------------------------- */

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  company: string;
  initials: string;
  featured?: boolean;
};

export const testimonials: Testimonial[] = [
  {
    featured: true,
    quote:
      "We did not need more leads. We needed to know which forty of the two thousand were real.",
    name: "Dana Ellery",
    role: "VP Revenue Operations",
    company: "Northmark Logistics",
    initials: "DE",
  },
  {
    quote:
      "The reasons next to the score did the convincing. Our AEs could see why an account surfaced, so they stopped treating the queue as a suggestion.",
    name: "Marcus Oyelaran",
    role: "Director of Demand Generation",
    company: "Verity Health",
    initials: "MO",
  },
  {
    quote:
      "Onboarding took nine days including the Salesforce review. I had budgeted a quarter for it.",
    name: "Priya Raghunathan",
    role: "Head of Growth",
    company: "Cadence Robotics",
    initials: "PR",
  },
];

/* -------------------------------------------------------------------------- */
/* About                                                                       */
/* -------------------------------------------------------------------------- */

export const principles = [
  {
    title: "Show the working",
    body: "A score with no explanation is an opinion with a number attached. Every reading Soundline produces can be traced back to the signals that made it.",
  },
  {
    title: "Measure against outcomes",
    body: "We fit models to closed deals, not to engagement proxies. If a signal does not move revenue in your data, it does not move the score.",
  },
  {
    title: "Fewer, better accounts",
    body: "Volume is the easiest metric to inflate and the least useful to act on. We optimise for the accounts a rep should call today.",
  },
  {
    title: "Ship inside the quarter",
    body: "A platform that takes six months to prove itself has already failed. First scored account within nine days, or we keep working for free.",
  },
];

export const teamMembers = [
  {
    name: "Dana Ellery",
    role: "Co-founder, CEO",
    initials: "DE",
    note: "Ran revenue operations at two logistics platforms. Started Soundline after rebuilding the same lead model for the fourth time.",
  },
  {
    name: "Tomas Rekdal",
    role: "Co-founder, CTO",
    initials: "TR",
    note: "Built streaming identity resolution at scale. Believes most attribution problems are really joins done badly.",
  },
  {
    name: "Ifeoma Adeyemi",
    role: "Head of Applied Modelling",
    initials: "IA",
    note: "Twelve years in credit risk. Brought the discipline of explainable scoring to a market that had none.",
  },
  {
    name: "Grant Whitlock",
    role: "Head of Customer Engineering",
    initials: "GW",
    note: "Has connected 300-odd Salesforce instances and remembers every one that fought back.",
  },
  {
    name: "Sunni Park",
    role: "Design Lead",
    initials: "SP",
    note: "Draws the interface the way a chart is drawn: only what a reader needs to make the next decision.",
  },
  {
    name: "Boaz Hartmann",
    role: "Head of Revenue",
    initials: "BH",
    note: "Sold into RevOps teams for a decade and refuses to run a discovery call longer than thirty minutes.",
  },
];

export const companyMilestones = [
  { year: "2021", event: "Founded in San Francisco after four months of customer interviews" },
  { year: "2022", event: "First production model shipped with Northmark Logistics" },
  { year: "2023", event: "Series A led by Kestrel Partners" },
  { year: "2025", event: "68 revenue teams, 1.2M accounts scored per quarter" },
];

/* -------------------------------------------------------------------------- */
/* FAQ                                                                         */
/* -------------------------------------------------------------------------- */

export const faqs = [
  {
    question: "How long does implementation take?",
    answer:
      "Nine days is our median from kickoff to the first scored account. Connectors go in on day one, historical backfill runs overnight, and the first model is fitted against your closed-won history in the first week.",
  },
  {
    question: "Do we need a data warehouse?",
    answer:
      "No. Soundline reads directly from your CRM, product analytics and marketing tools. If you already have a warehouse we will read from it instead, since the joins are usually cleaner there.",
  },
  {
    question: "What happens to our existing lead score?",
    answer:
      "It stays where it is. Most teams run both for a quarter and compare which one predicted closed-won more accurately, then retire the old model once the answer is obvious.",
  },
  {
    question: "How is a depth reading different from an intent score?",
    answer:
      "Intent scores tell you a company is in market. A depth reading tells you how far this specific account has moved toward buying from you, based on your own outcomes, and shows the four signals behind the number.",
  },
  {
    question: "Where does our data live?",
    answer:
      "In a single-tenant instance in the region you choose. SOC 2 Type II, and we sign a DPA before the first connector is authorised.",
  },
  {
    question: "What does it cost?",
    answer:
      "Pricing is by scored account volume and starts at $2,400 a month. There is no implementation fee and no annual lock-in in the first year.",
  },
];

export const demoExpectations = [
  { label: "Reply time", value: "Within one business day" },
  { label: "First call", value: "30 minutes, no deck" },
  { label: "Who joins", value: "A solutions engineer, not an SDR" },
  { label: "What you leave with", value: "A scored sample of your own accounts" },
];
