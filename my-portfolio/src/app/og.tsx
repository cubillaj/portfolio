import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };

type OgProps = { kicker: string; title: string; body: string; chips: string[] };

export function renderOg({ kicker, title, body, chips }: OgProps) {
  return new ImageResponse(
    (
      <div style={{
        width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between",
        padding: 72, background: "#0b0c10", color: "#f4f4f5",
        backgroundImage: "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.09) 1px, transparent 0)",
        backgroundSize: "28px 28px",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 26, color: "#8ea2ff" }}>
          <div style={{ width: 14, height: 14, borderRadius: 14, background: "#34d399" }} />
          {kicker}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: title.length > 40 ? 58 : 72, fontWeight: 700, letterSpacing: "-0.03em", lineHeight: 1.05 }}>{title}</div>
          <div style={{ fontSize: 30, color: "#a1a1aa", lineHeight: 1.35, maxWidth: 1000 }}>{body}</div>
        </div>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          {chips.slice(0, 6).map((chip) => (
            <div key={chip} style={{ display: "flex", padding: "8px 18px", border: "1px solid rgba(255,255,255,0.18)", borderRadius: 10, fontSize: 22, color: "#d4d4d8" }}>
              {chip}
            </div>
          ))}
        </div>
      </div>
    ),
    ogSize,
  );
}
