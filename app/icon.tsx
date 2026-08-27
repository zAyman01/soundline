import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

/** The sounding mark: a line dropped from the surface with its weight. */
export default function Icon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#04121e",
      }}
    >
      <svg width="20" height="24" viewBox="0 0 22 26">
        <path d="M2 4.5h18M4.5 9.5h13" stroke="#d9a441" strokeOpacity="0.45" />
        <path d="M11 1.5v18" stroke="#d9a441" strokeWidth="1.8" />
        <path d="M11 25 7.4 19.2h7.2z" fill="#d9a441" />
      </svg>
    </div>,
    size,
  );
}
