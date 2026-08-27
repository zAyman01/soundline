import { cn } from "@/lib/cn";
import { ConsoleFrame, ScoreReasons } from "./console";

/* -------------------------------------------------------------------------- */
/* 1. Signal capture - one account timeline                                     */
/* -------------------------------------------------------------------------- */

const TIMELINE = [
  { source: "Segment", event: "Pricing page, 4m 12s", when: "Today 09:14", hot: true },
  { source: "Gmail", event: "Forwarded to ops@northmark", when: "Today 09:31", hot: true },
  { source: "Salesforce", event: "Contact added: VP Operations", when: "Today 11:02" },
  { source: "Gong", event: "Discovery call, 22 min", when: "Mon 15:40" },
  { source: "Marketo", event: "Freight benchmark report", when: "Fri 08:55" },
  { source: "Product", event: "Sandbox created", when: "Thu 17:21" },
];

export function CapturePanel({ className }: { className?: string }) {
  return (
    <ConsoleFrame view="Account timeline" status="11 sources" className={className}>
      <div className="p-4 sm:p-5">
        <ol className="relative space-y-3.5 pl-5">
          <span
            aria-hidden="true"
            className="absolute top-1.5 bottom-1.5 left-[3px] w-px bg-[rgb(201_221_221_/_0.16)]"
          />
          {TIMELINE.map((entry) => (
            <li key={entry.event} className="relative">
              <span
                aria-hidden="true"
                className={cn(
                  "absolute top-[7px] -left-5 block h-[7px] w-[7px] rounded-full",
                  entry.hot ? "bg-sand" : "bg-sound-400",
                )}
              />
              <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                <span
                  className={cn(
                    "u-label text-[0.58rem]",
                    entry.hot ? "text-sand" : "text-shoal-200/40",
                  )}
                >
                  {entry.source}
                </span>
                <span className="text-[0.82rem] text-shoal-100">{entry.event}</span>
                <span className="u-mono ml-auto text-[0.62rem] whitespace-nowrap text-shoal-200/35">
                  {entry.when}
                </span>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </ConsoleFrame>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. Depth scoring - the reading and its working                               */
/* -------------------------------------------------------------------------- */

export function ScoringPanel({ className }: { className?: string }) {
  return (
    <ConsoleFrame view="Depth reading" status="Model v14" className={className}>
      <div className="p-4 sm:p-5">
        <div className="flex items-end gap-4">
          <p className="u-metric text-[3.6rem] leading-[0.8] text-sand">84</p>
          <div className="pb-1.5">
            <p className="u-label text-[0.58rem] text-shoal-200/45">Depth reading</p>
            <p className="u-mono mt-1 text-[0.7rem] text-kelp">
              Past threshold · high confidence
            </p>
          </div>
        </div>

        {/* Quantized band scale */}
        <div className="mt-4 flex h-2 w-full gap-px overflow-hidden rounded-[2px]">
          {Array.from({ length: 20 }, (_, i) => (
            <span
              key={i}
              className={cn(
                "flex-1",
                i < 17 ? (i >= 14 ? "bg-sand" : "bg-sound-500") : "bg-sound-800",
              )}
            />
          ))}
        </div>
        <div className="mt-1.5 flex justify-between">
          <span className="u-mono text-[0.6rem] text-shoal-200/35">0</span>
          <span className="u-mono text-[0.6rem] text-sand">70 threshold</span>
          <span className="u-mono text-[0.6rem] text-shoal-200/35">100</span>
        </div>

        <div className="my-4 h-px w-full bg-[rgb(201_221_221_/_0.12)]" />
        <p className="u-label mb-3 text-[0.58rem] text-shoal-200/40">What moved it</p>
        <ScoreReasons />
      </div>
    </ConsoleFrame>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. Routing - who gets it, and how fast                                       */
/* -------------------------------------------------------------------------- */

const REPS = [
  { name: "A. Vance", territory: "Midwest", load: 62, winRate: "34%", assigned: true },
  { name: "J. Okonkwo", territory: "Midwest", load: 88, winRate: "29%" },
  { name: "R. Salcedo", territory: "West", load: 41, winRate: "31%" },
];

export function RoutingPanel({ className }: { className?: string }) {
  return (
    <ConsoleFrame view="Routing queue" status="SLA 15 min" className={className}>
      <div className="p-4 sm:p-5">
        <div className="mb-4 rounded-[6px] border border-sand/35 bg-sand/8 p-3">
          <div className="flex items-center justify-between gap-3">
            <span className="u-label text-[0.58rem] text-sand">Assigning</span>
            <span className="u-mono text-[0.62rem] text-shoal-200/45">00:00:47 elapsed</span>
          </div>
          <p className="mt-1.5 text-[0.9rem] text-shoal-100">Northmark Logistics · depth 84</p>
        </div>

        <ul className="space-y-3">
          {REPS.map((rep) => (
            <li key={rep.name}>
              <div className="flex items-baseline justify-between gap-3">
                <span className="text-[0.82rem] text-shoal-100">
                  {rep.name}
                  <span className="u-mono ml-2 text-[0.62rem] text-shoal-200/35">
                    {rep.territory}
                  </span>
                </span>
                <span className="u-mono text-[0.62rem] text-shoal-200/45">
                  win {rep.winRate}
                </span>
              </div>
              <div className="mt-1.5 flex items-center gap-2.5">
                <span className="h-1.5 flex-1 overflow-hidden rounded-[2px] bg-sound-800">
                  <span
                    className={cn("block h-full", rep.assigned ? "bg-sand" : "bg-sound-400")}
                    style={{ width: `${rep.load}%` }}
                  />
                </span>
                <span className="u-mono w-9 text-right text-[0.6rem] text-shoal-200/35">
                  {rep.load}%
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </ConsoleFrame>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. Reporting - pipeline split by depth band                                  */
/* -------------------------------------------------------------------------- */

const BANDS = [
  { band: "85-100", accounts: 62, pipeline: "$4.1M", win: 41, height: 100 },
  { band: "70-84", accounts: 249, pipeline: "$9.8M", win: 28, height: 74 },
  { band: "50-69", accounts: 611, pipeline: "$3.2M", win: 9, height: 31 },
  { band: "0-49", accounts: 2840, pipeline: "$0.6M", win: 2, height: 11 },
];

export function ReportingPanel({ className }: { className?: string }) {
  return (
    <ConsoleFrame view="Pipeline by depth band" status="Q3 to date" className={className}>
      <div className="p-4 sm:p-5">
        <div className="flex h-28 items-end gap-2 border-b border-[rgb(201_221_221_/_0.22)]">
          {BANDS.map((band, index) => (
            <div key={band.band} className="flex h-full flex-1 flex-col justify-end gap-1.5">
              <span className="u-mono text-center text-[0.62rem] text-shoal-200/50">
                {band.pipeline}
              </span>
              <span
                className={cn(
                  "block w-full rounded-t-[2px]",
                  index === 0 ? "bg-sand" : index === 1 ? "bg-sound-400" : "bg-sound-600",
                )}
                style={{ height: `${band.height}%` }}
              />
            </div>
          ))}
        </div>

        <table className="mt-4 w-full">
          <thead>
            <tr className="u-label text-[0.55rem] text-shoal-200/35">
              <th scope="col" className="pb-2 text-left font-normal">
                Band
              </th>
              <th scope="col" className="pb-2 text-right font-normal">
                Accounts
              </th>
              <th scope="col" className="pb-2 text-right font-normal">
                Win rate
              </th>
            </tr>
          </thead>
          <tbody className="u-mono text-[0.72rem] text-shoal-100">
            {BANDS.map((band) => (
              <tr key={band.band} className="border-t border-[rgb(201_221_221_/_0.08)]">
                <td className="py-1.5 text-left">{band.band}</td>
                <td className="py-1.5 text-right text-shoal-200/60">
                  {band.accounts.toLocaleString("en-US")}
                </td>
                <td className="py-1.5 text-right">{band.win}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </ConsoleFrame>
  );
}

export const solutionPanels: Record<
  string,
  (props: { className?: string }) => React.JSX.Element
> = {
  capture: CapturePanel,
  scoring: ScoringPanel,
  routing: RoutingPanel,
  reporting: ReportingPanel,
};
