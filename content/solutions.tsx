import type { ReactNode } from "react";

const s = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.35,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export type Solution = {
  id: string;
  name: string;
  /** Nav-menu one-liner. */
  summary: string;
  headline: string;
  what: string;
  why: string;
  outcome: string;
  outcomeLabel: string;
  capabilities: { title: string; body: string }[];
  icon: ReactNode;
};

export const solutions: Solution[] = [
  {
    id: "capture",
    name: "Signal capture",
    summary: "Product, web, email and CRM events on one timeline",
    headline: "Every signal on one waterline.",
    what: "Soundline pulls product events, site behaviour, email replies, call notes and CRM history into a single account timeline - no reverse-ETL project, no warehouse rebuild.",
    why: "Buying signals arrive in eight tools and get read in none. The pattern that predicts a deal is almost never visible inside any one of them.",
    outcome: "11 sources",
    outcomeLabel: "unified per account, on average",
    capabilities: [
      {
        title: "Native connectors",
        body: "Salesforce, HubSpot, Segment, Snowflake, Marketo, Gong, Outreach and Postgres. Two-way, incremental, and reconciled every 90 seconds.",
      },
      {
        title: "Identity resolution",
        body: "Anonymous sessions, personal inboxes and duplicate CRM records collapse into one account before anything is scored.",
      },
      {
        title: "Backfill on connect",
        body: "Eighteen months of history arrives with the first sync, so the model has something to learn from on day one.",
      },
    ],
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-full w-full">
        <path {...s} d="M2.6 12h4l2-4.6 3 10.2 2.6-6.4 1.7 3.4h5.5" />
      </svg>
    ),
  },
  {
    id: "scoring",
    name: "Depth scoring",
    summary: "One 0-100 reading of how far an account really is",
    headline: "A score your reps actually believe.",
    what: "Each account gets a depth reading from 0 to 100, with the four signals that moved it most shown in plain language next to the number.",
    why: "Point-based lead scores are invented in a spreadsheet and defended in meetings. Sales stops trusting them the first week the numbers do not match the calls.",
    outcome: "92%",
    outcomeLabel: "agreement with closed-won accounts",
    capabilities: [
      {
        title: "Trained on your outcomes",
        body: "The model fits your closed-won and closed-lost history, not an industry template borrowed from someone else's funnel.",
      },
      {
        title: "Readable reasons",
        body: "Every score shows its working: which signals raised it, which held it down, and how much each one counted.",
      },
      {
        title: "Drift alerts",
        body: "When a segment starts behaving differently from its training window, Soundline flags it before the pipeline forecast bends.",
      },
    ],
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-full w-full">
        <path {...s} d="M12 2.8v18.4" />
        <path {...s} d="M12 21.2 8.6 16.6h6.8z" />
        <path {...s} d="M4.4 7.4h4M15.6 11.6h4M4.4 11.6h2.6M17 7.4h2.6" opacity="0.5" />
      </svg>
    ),
  },
  {
    id: "routing",
    name: "Routing and handoff",
    summary: "Qualified accounts reach the right rep in minutes",
    headline: "The right rep, inside four minutes.",
    what: "Accounts that cross your threshold are assigned by territory, workload and past win rate, then delivered to the rep with the timeline already written.",
    why: "Response time decides more deals than messaging does. Most teams lose their best accounts to a Tuesday-morning queue.",
    outcome: "4 min",
    outcomeLabel: "median time to first human touch",
    capabilities: [
      {
        title: "Rules you can read",
        body: "Routing logic is written in sentences, versioned, and testable against last quarter before it goes live.",
      },
      {
        title: "Briefed handoff",
        body: "The rep opens a timeline, the score reasons, and a suggested opening - not a name and a phone number.",
      },
      {
        title: "Round-trip enforcement",
        body: "An account that sits untouched past your SLA reassigns itself and tells the manager why.",
      },
    ],
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-full w-full">
        <circle {...s} cx="4.6" cy="12" r="2" />
        <circle {...s} cx="19.4" cy="6.4" r="2" />
        <circle {...s} cx="19.4" cy="17.6" r="2" />
        <path {...s} d="M6.6 11.2c4-1.4 6.4-2.2 10.8-4.4M6.6 12.8c4 1.4 6.4 2.2 10.8 4.4" />
      </svg>
    ),
  },
  {
    id: "reporting",
    name: "Revenue reporting",
    summary: "Attribution that holds up in a board meeting",
    headline: "Proof that survives the board meeting.",
    what: "Pipeline, conversion and cycle time reported by depth band, so you can show exactly what changed and which spend produced it.",
    why: "Marketing reports leads, sales reports pipeline, and finance believes neither. The argument repeats every quarter.",
    outcome: "31%",
    outcomeLabel: "median lift in win rate on scored accounts",
    capabilities: [
      {
        title: "Depth-band cohorts",
        body: "Every metric splits by score band, so 'more leads' can never hide a drop in quality.",
      },
      {
        title: "Spend traced to depth",
        body: "Channel and campaign spend maps to the depth it actually produced, not to first-touch luck.",
      },
      {
        title: "Board-ready exports",
        body: "One click to a dated PDF or a live link, with the underlying account list attached.",
      },
    ],
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-full w-full">
        <path {...s} d="M3.4 20.2h17.2" />
        <path {...s} d="M6.4 20.2v-6.4M11 20.2V8.6M15.6 20.2v-9M20.2 20.2V4.4" />
      </svg>
    ),
  },
];

export function solutionById(id: string): Solution | undefined {
  return solutions.find((solution) => solution.id === id);
}

/** The 90-second journey of a single account. Order carries meaning here. */
export const pipelineStages = [
  {
    step: "Capture",
    fathom: 4,
    title: "The signal arrives",
    body: "A director at a 400-person freight company opens your pricing page for the third time this week, then forwards it internally.",
    detail: "3 sessions · 1 forward · 2 known contacts",
  },
  {
    step: "Weigh",
    fathom: 12,
    title: "Weighted against history",
    body: "Soundline compares the pattern to every account you have closed and lost. Forwards inside a buying committee are the strongest single predictor you have.",
    detail: "Model v14 · 21 features · trained on 4 years",
  },
  {
    step: "Qualify",
    fathom: 26,
    title: "Depth returns: 84",
    body: "Above your threshold of 70, with the four reasons attached. Below it, the account keeps accruing signal instead of burning a rep's morning.",
    detail: "Threshold 70 · confidence high",
  },
  {
    step: "Route",
    fathom: 41,
    title: "On a rep's screen",
    body: "Assigned to the Midwest team by territory and current load, with the timeline, the score reasons and a suggested opening already written.",
    detail: "Assigned 00:00:47 · SLA 15 min",
  },
] as const;
