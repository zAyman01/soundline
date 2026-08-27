export type CaseResult = {
  value: string;
  label: string;
  note: string;
};

export type CaseChapter = {
  eyebrow: string;
  fathom: number;
  title: string;
  body: string[];
  aside?: { label: string; value: string }[];
};

export type CaseStudy = {
  slug: string;
  client: string;
  industry: string;
  sector: string;
  headline: string;
  /** Hand-set line breaks for the case-study page h1. */
  headlineLines: string[];
  summary: string;
  /** Set when the full story is written. Teasers link to the index instead. */
  published: boolean;
  facts: { label: string; value: string }[];
  results: CaseResult[];
  chapters: CaseChapter[];
  quote?: { text: string; name: string; role: string; initials: string };
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "northmark-logistics",
    client: "Northmark Logistics",
    industry: "Freight and 3PL",
    sector: "Enterprise logistics",
    headline: "180,000 accounts, sounded once, and a sales team that stopped guessing.",
    headlineLines: ["180,000 accounts,", "sounded once."],
    summary:
      "Northmark had more inbound than its team could work and no reliable way to tell a shipper comparing quotes from one that was ready to move. In two quarters they cut research time nearly in half and raised win rate by a third.",
    published: true,
    facts: [
      { label: "Headcount", value: "1,900" },
      { label: "Revenue team", value: "64 AEs, 22 SDRs" },
      { label: "First score", value: "Day 9" },
      { label: "Measured over", value: "Two quarters, 2024" },
    ],
    results: [
      {
        value: "+47%",
        label: "Qualified pipeline",
        note: "Accounts reaching stage 2, quarter over quarter",
      },
      {
        value: "+31%",
        label: "Win rate on sourced deals",
        note: "Compared with the prior four-quarter average",
      },
      {
        value: "-42%",
        label: "Manual research time",
        note: "Measured from rep calendar and CRM activity logs",
      },
      {
        value: "-19 days",
        label: "Average cycle length",
        note: "From first qualified touch to closed-won",
      },
    ],
    chapters: [
      {
        eyebrow: "The problem",
        fathom: 6,
        title: "Two thousand inbound accounts a month, and no way to rank them.",
        body: [
          "Northmark's marketing team was hitting every volume target it had. Inbound had grown four quarters running, the content programme was working, and the pipeline number in the board deck went up every month.",
          "The sales floor told a different story. AEs worked the queue in the order it arrived, which meant a freight broker comparing rates for a research project got the same forty minutes as a manufacturer three weeks from switching providers. The team's own estimate was that fewer than one in twenty inbound accounts was worth a call that week.",
          "The existing lead score had been built in a workshop in 2021 and awarded points for webinar attendance. By 2024 nobody on the sales floor opened the queue in score order, and the RevOps team had stopped defending it.",
        ],
        aside: [
          { label: "Inbound per month", value: "~2,000 accounts" },
          { label: "Worked per rep per week", value: "31" },
          { label: "Reaching stage 2", value: "4.1%" },
        ],
      },
      {
        eyebrow: "The approach",
        fathom: 15,
        title: "Fit the model to deals Northmark had already won.",
        body: [
          "We started from outcomes rather than opinions. Four years of closed-won and closed-lost history went in first, along with the CRM activity trail behind each one, and we asked a narrow question: which observable behaviours actually preceded a signed contract at Northmark specifically.",
          "Two answers surprised the team. Pricing-page depth mattered far less than they assumed. And an internal forward - one contact sending a page to a second contact at the same company - was the single strongest predictor in the entire feature set, worth more than every content download combined.",
          "That finding shaped the rollout. Rather than replace the existing score on day one, we ran both in parallel for a full quarter and let the closed-won data settle the argument in public.",
        ],
        aside: [
          { label: "Training window", value: "4 years, 11,400 deals" },
          { label: "Features retained", value: "21 of 63 tested" },
          { label: "Top predictor", value: "Internal forward within 7 days" },
        ],
      },
      {
        eyebrow: "The build",
        fathom: 28,
        title: "Nine days to the first score, one quarter to full cutover.",
        body: [
          "Connectors to Salesforce, Segment, Marketo and Gong were authorised on day one, and eighteen months of history backfilled overnight. Identity resolution collapsed 180,000 raw records into 74,000 real accounts - a reconciliation the team had postponed for three years.",
          "The first fitted model returned depth readings on day nine. Routing went live two weeks later: territory and current workload decide the owner, and any account sitting untouched past fifteen minutes reassigns itself and notifies the manager.",
          "The change that reps noticed was not the number. It was that each account arrived with its timeline, its four score reasons and a suggested opening already written, so the first call could start with the customer's situation rather than a reconstruction of it.",
        ],
        aside: [
          { label: "Raw records", value: "180,000" },
          { label: "Resolved accounts", value: "74,000" },
          { label: "First score", value: "Day 9" },
          { label: "Full cutover", value: "Day 71" },
        ],
      },
      {
        eyebrow: "The result",
        fathom: 44,
        title: "Fewer accounts worked, materially more pipeline.",
        body: [
          "Reps worked 38% fewer accounts per week and produced 47% more qualified pipeline. That is the whole story in one sentence, and it is the sentence the CFO repeated in the next board meeting.",
          "Win rate on sourced deals rose 31% against the prior four-quarter average, and average cycle length fell by nineteen days - most of it recovered at the front, where accounts now reach a human while the buying committee is still talking.",
          "The old lead score was retired at the end of the parallel quarter. Nobody asked for it back.",
        ],
      },
    ],
    quote: {
      text: "We did not need more leads. We needed to know which forty of the two thousand were real. The first quarter after rollout was the cleanest forecast I have ever presented.",
      name: "Dana Ellery",
      role: "VP Revenue Operations, Northmark Logistics",
      initials: "DE",
    },
  },
  {
    slug: "verity-health",
    client: "Verity Health",
    industry: "Clinical software",
    sector: "Healthcare SaaS",
    headline: "Cutting a 60-day evaluation cycle down to 34.",
    headlineLines: ["Cutting a 60-day", "evaluation cycle", "down to 34."],
    summary:
      "Long committee-led evaluations meant Verity's reps were guessing which of eleven stakeholders mattered. Depth scoring at the contact level told them where the decision actually sat.",
    published: false,
    facts: [
      { label: "Headcount", value: "600" },
      { label: "First score", value: "Day 12" },
    ],
    results: [
      { value: "-26 days", label: "Evaluation cycle", note: "Median, post-rollout" },
      { value: "+22%", label: "Multi-threaded deals", note: "Two or more contacts engaged" },
    ],
    chapters: [],
  },
  {
    slug: "cadence-robotics",
    client: "Cadence Robotics",
    industry: "Warehouse automation",
    sector: "Industrial",
    headline: "A nine-person team covering a market built for thirty.",
    headlineLines: ["A nine-person team", "covering a market", "built for thirty."],
    summary:
      "Cadence could not hire fast enough to work its inbound. Routing by fit rather than queue order let a small team behave like a much larger one.",
    published: false,
    facts: [
      { label: "Headcount", value: "140" },
      { label: "Rollout", value: "9 days to first score" },
    ],
    results: [
      { value: "3.4x", label: "Pipeline per rep", note: "Against the prior year" },
      { value: "-51%", label: "Time in research", note: "Rep calendar analysis" },
    ],
    chapters: [],
  },
];

export function caseStudyBySlug(slug: string): CaseStudy | undefined {
  return caseStudies.find((study) => study.slug === slug);
}

export const featuredCaseStudy = caseStudies[0]!;
