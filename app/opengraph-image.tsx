import { ImageResponse } from "next/og";

export const alt = "Soundline - depth-of-intent scoring for B2B revenue teams";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Share card, drawn from the same chart language as the site. */
export default function OpengraphImage() {
  const soundings = [
    { x: 120, score: 22 },
    { x: 220, score: 47 },
    { x: 320, score: 31 },
    { x: 420, score: 66 },
    { x: 520, score: 38 },
    { x: 620, score: 84 },
    { x: 720, score: 27 },
    { x: 820, score: 58 },
    { x: 920, score: 91 },
    { x: 1020, score: 41 },
  ];

  const top = 330;
  const depth = (score: number) => top + (score / 100) * 250;

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#04121e",
        padding: "64px 72px",
        fontFamily: "sans-serif",
      }}
    >
      {/* Depth strata, quantized */}
      <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column" }}>
        <div style={{ height: 330, background: "#04121e" }} />
        <div style={{ height: 62, background: "#0b2b3e" }} />
        <div style={{ height: 62, background: "#0a2536" }} />
        <div style={{ height: 62, background: "#081f2d" }} />
        <div style={{ height: 114, background: "#061826" }} />
      </div>

      {soundings.map((sounding) => (
        <div
          key={sounding.x}
          style={{
            position: "absolute",
            left: sounding.x,
            top: top,
            width: sounding.score > 70 ? 2 : 1,
            height: depth(sounding.score) - top,
            background: sounding.score > 70 ? "#d9a441" : "#3f7f97",
          }}
        />
      ))}

      <div style={{ position: "relative", display: "flex", alignItems: "center", gap: 16 }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <div style={{ width: 2, height: 34, background: "#d9a441" }} />
          <div
            style={{
              width: 0,
              height: 0,
              borderLeft: "9px solid transparent",
              borderRight: "9px solid transparent",
              borderTop: "13px solid #d9a441",
            }}
          />
        </div>
        <div
          style={{
            color: "#dbe8e6",
            fontSize: 30,
            letterSpacing: 6,
            fontWeight: 600,
          }}
        >
          SOUNDLINE
        </div>
      </div>

      <div style={{ position: "relative", display: "flex", flexDirection: "column" }}>
        <div
          style={{
            color: "#f1f7f7",
            fontSize: 78,
            lineHeight: 1.02,
            letterSpacing: -2,
            fontWeight: 700,
            maxWidth: 900,
          }}
        >
          Stop selling to the surface.
        </div>
        <div
          style={{
            marginTop: 26,
            color: "#9fbcc4",
            fontSize: 27,
            lineHeight: 1.4,
            maxWidth: 780,
          }}
        >
          Depth-of-intent scoring for B2B revenue teams.
        </div>
      </div>
    </div>,
    size,
  );
}
