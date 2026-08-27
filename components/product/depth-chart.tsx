"use client";

import { cn } from "@/lib/cn";

/**
 * Account soundings, drawn the way a survey vessel plots them: a line dropped
 * from the surface for each account, stopping at the depth its intent reaches.
 * Anything past the threshold rule is worth a call today.
 *
 * Data is fixed rather than random so server and client render identically.
 */

type Sounding = { x: number; score: number; hot?: boolean };

const SOUNDINGS: Sounding[] = [
  { x: 46, score: 18 },
  { x: 76, score: 41 },
  { x: 106, score: 27 },
  { x: 136, score: 63 },
  { x: 166, score: 34 },
  { x: 196, score: 78, hot: true },
  { x: 226, score: 22 },
  { x: 256, score: 52 },
  { x: 286, score: 91, hot: true },
  { x: 316, score: 37 },
  { x: 346, score: 45 },
  { x: 376, score: 71, hot: true },
  { x: 406, score: 29 },
  { x: 436, score: 58 },
];

/** The account currently being sounded - drops last, and keeps pinging. */
const LIVE = { x: 286, score: 84 };

const W = 480;
const H = 300;
const TOP = 26;
const BOTTOM = 276;
const THRESHOLD = 70;

const depthOf = (score: number) => TOP + ((BOTTOM - TOP) * score) / 100;

const STRATA = [
  { from: 0, to: 25, fill: "#0d3247" },
  { from: 25, to: 50, fill: "#0b2b3e" },
  { from: 50, to: 75, fill: "#092334" },
  { from: 75, to: 100, fill: "#071b2a" },
];

export function DepthChart({ className }: { className?: string }) {
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className={cn("h-auto w-full", className)}
      role="img"
      aria-label="Depth chart plotting 14 accounts by intent score. Three accounts sit past the qualification threshold of 70; the account currently being scored reads 84."
    >
      <defs>
        <clipPath id="dc-water">
          <rect x="0" y={TOP} width={W} height={BOTTOM - TOP} />
        </clipPath>
      </defs>

      {/* Quantized depth strata - hard steps, never a gradient */}
      <g clipPath="url(#dc-water)">
        {STRATA.map((band) => (
          <rect
            key={band.from}
            x="0"
            y={depthOf(band.from)}
            width={W}
            height={depthOf(band.to) - depthOf(band.from)}
            fill={band.fill}
          />
        ))}

        {/* Contour hairlines every 5 score points */}
        {Array.from({ length: 20 }, (_, i) => (i + 1) * 5).map((score) => (
          <line
            key={score}
            x1="0"
            x2={W}
            y1={depthOf(score)}
            y2={depthOf(score)}
            stroke="#c9dddd"
            strokeOpacity={score % 25 === 0 ? 0.16 : 0.05}
          />
        ))}
      </g>

      {/* Surface line */}
      <line x1="0" x2={W} y1={TOP} y2={TOP} stroke="#4f9cb0" strokeOpacity="0.55" />

      {/* Score axis */}
      {[0, 25, 50, 75, 100].map((score) => (
        <text
          key={score}
          x="10"
          y={depthOf(score) + 3.5}
          fill="#7ba3b2"
          fontSize="9"
          fontFamily="var(--font-mono), monospace"
          letterSpacing="0.08em"
        >
          {score}
        </text>
      ))}

      {/* Qualification threshold */}
      <g>
        <line
          x1="30"
          x2={W - 8}
          y1={depthOf(THRESHOLD)}
          y2={depthOf(THRESHOLD)}
          stroke="#d9a441"
          strokeOpacity="0.85"
          strokeDasharray="5 4"
        />
        <text
          x={W - 8}
          y={depthOf(THRESHOLD) - 8}
          textAnchor="end"
          fill="#d9a441"
          fontSize="9"
          fontFamily="var(--font-mono), monospace"
          letterSpacing="0.14em"
        >
          THRESHOLD 70
        </text>
      </g>

      {/* Soundings */}
      <g>
        {SOUNDINGS.map((sounding, index) => {
          const y = depthOf(sounding.score);
          const stroke = sounding.hot ? "#d9a441" : "#4b90ab";
          const delay = `${140 + index * 55}ms`;
          return (
            <g key={sounding.x}>
              <line
                x1={sounding.x}
                x2={sounding.x}
                y1={TOP}
                y2={y}
                stroke={stroke}
                strokeOpacity={sounding.hot ? 0.85 : 0.6}
                style={{
                  transformBox: "fill-box",
                  transformOrigin: "top",
                  animation: `sounding-drop 820ms var(--ease-out-depth) ${delay} both`,
                }}
              />
              <g transform={`rotate(45 ${sounding.x} ${y})`}>
                <rect
                  x={sounding.x - 3}
                  y={y - 3}
                  width="6"
                  height="6"
                  fill={sounding.hot ? "#d9a441" : "#4f9cb0"}
                  fillOpacity={sounding.hot ? 1 : 0.85}
                  style={{
                    transformBox: "fill-box",
                    transformOrigin: "center",
                    animation: `sounding-land 300ms var(--ease-out-depth) calc(${delay} + 560ms) both`,
                  }}
                />
              </g>
            </g>
          );
        })}
      </g>

      {/* The live sounding */}
      <g>
        <line
          x1={LIVE.x}
          x2={LIVE.x}
          y1={TOP}
          y2={depthOf(LIVE.score)}
          stroke="#edbf62"
          strokeWidth="1.4"
        />
        <circle
          cx={LIVE.x}
          cy={depthOf(LIVE.score)}
          r="9"
          fill="none"
          stroke="#edbf62"
          style={{
            transformBox: "fill-box",
            transformOrigin: "center",
            animation: "ping-out 2.8s var(--ease-out-depth) infinite",
          }}
        />
        <circle cx={LIVE.x} cy={depthOf(LIVE.score)} r="4" fill="#edbf62" />
        <g transform={`translate(${LIVE.x + 12} ${depthOf(LIVE.score) + 4})`}>
          <text
            fill="#f1f7f7"
            fontSize="13"
            fontFamily="var(--font-mono), monospace"
            letterSpacing="0.02em"
          >
            84
          </text>
        </g>
      </g>
    </svg>
  );
}
