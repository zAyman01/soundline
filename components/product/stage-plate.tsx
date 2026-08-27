import { cn } from "@/lib/cn";

/**
 * Four small plates, one per stage of the passage. Each one draws the actual
 * mechanic of that stage rather than a decorative icon.
 */

const line = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

function Capture({ active }: { active: boolean }) {
  const events = [
    { x: 12, y: 10 },
    { x: 34, y: 22 },
    { x: 26, y: 40 },
    { x: 50, y: 14 },
    { x: 44, y: 48 },
  ];

  return (
    <>
      {events.map((event) => (
        <g key={`${event.x}-${event.y}`}>
          <path
            {...line}
            d={`M${event.x} ${event.y} C ${event.x + 30} ${event.y}, ${88 - 26} 32, 88 32`}
            strokeOpacity={active ? 0.4 : 0.2}
          />
          <circle cx={event.x} cy={event.y} r="2.4" fill="currentColor" fillOpacity="0.55" />
        </g>
      ))}
      <circle cx="88" cy="32" r="4" fill="#d9a441" />
      <path {...line} d="M96 32h20" stroke="#d9a441" strokeOpacity={active ? 1 : 0.4} />
    </>
  );
}

function Weigh({ active }: { active: boolean }) {
  const bars = [26, 44, 18, 52, 34, 60, 22];
  return (
    <>
      <path {...line} d="M8 56h112" strokeOpacity="0.35" />
      {bars.map((height, index) => (
        <rect
          key={index}
          x={16 + index * 15}
          y={56 - height}
          width="7"
          height={height}
          rx="1"
          fill={index === 5 ? "#d9a441" : "currentColor"}
          fillOpacity={index === 5 ? (active ? 1 : 0.6) : 0.3}
        />
      ))}
      <path
        {...line}
        d="M8 22h112"
        stroke="#d9a441"
        strokeDasharray="4 4"
        strokeOpacity="0.6"
      />
    </>
  );
}

function Qualify({ active }: { active: boolean }) {
  return (
    <>
      <path
        {...line}
        d="M8 34h112"
        stroke="#d9a441"
        strokeDasharray="5 4"
        strokeOpacity="0.75"
      />
      {[18, 40, 62, 84, 106].map((x, index) => {
        const depth = [16, 46, 24, 52, 30][index] ?? 30;
        const past = depth > 34;
        return (
          <g key={x}>
            <path {...line} d={`M${x} 8v${depth - 8}`} strokeOpacity={past ? 0.7 : 0.3} />
            <rect
              x={x - 3}
              y={depth - 3}
              width="6"
              height="6"
              transform={`rotate(45 ${x} ${depth})`}
              fill={past ? "#d9a441" : "currentColor"}
              fillOpacity={past ? (active ? 1 : 0.6) : 0.4}
            />
          </g>
        );
      })}
    </>
  );
}

function Route({ active }: { active: boolean }) {
  return (
    <>
      <circle cx="16" cy="32" r="5" fill="#d9a441" />
      <path
        {...line}
        d="M24 32c22-2 26-14 44-16"
        strokeOpacity={active ? 0.9 : 0.35}
        stroke="#d9a441"
      />
      <path {...line} d="M24 32h44" strokeOpacity="0.25" />
      <path {...line} d="M24 32c22 2 26 14 44 16" strokeOpacity="0.25" />
      {[
        { y: 16, on: true },
        { y: 32, on: false },
        { y: 48, on: false },
      ].map((node) => (
        <g key={node.y}>
          <rect
            x="72"
            y={node.y - 7}
            width="42"
            height="14"
            rx="2"
            fill="none"
            stroke={node.on ? "#d9a441" : "currentColor"}
            strokeOpacity={node.on ? (active ? 1 : 0.5) : 0.28}
          />
          <rect
            x="76"
            y={node.y - 2}
            width={node.on ? 22 : 14}
            height="3"
            rx="1"
            fill={node.on ? "#d9a441" : "currentColor"}
            fillOpacity={node.on ? 0.9 : 0.25}
          />
        </g>
      ))}
    </>
  );
}

const PLATES = [Capture, Weigh, Qualify, Route];

const CAPTIONS = [
  "Signals from every source collapse onto one account timeline.",
  "Each signal is weighted against four years of closed deals.",
  "A reading is returned and compared with your threshold.",
  "The account is assigned to the rep most likely to close it.",
];

export function StagePlate({
  index,
  active,
  className,
}: {
  index: number;
  active: boolean;
  className?: string;
}) {
  const Plate = PLATES[index] ?? PLATES[0]!;

  return (
    <div
      className={cn(
        "rounded-[8px] border border-[rgb(230_237_236_/_0.18)] bg-[#0a3149] p-4",
        className,
      )}
    >
      <svg
        viewBox="0 0 128 64"
        className="h-auto w-full text-shoal-200"
        role="img"
        aria-label={CAPTIONS[index] ?? ""}
      >
        <Plate active={active} />
      </svg>
    </div>
  );
}
