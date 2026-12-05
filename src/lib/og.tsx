import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };

/** Shared 1200×630 Open Graph card: request line, big title, one line of context. */
export function ogImage({ path, title, subtitle, foot }: { path: string; title: string; subtitle: string; foot: string }) {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#0A0E0E", color: "#EAEEEA", padding: "72px 80px", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 28, fontFamily: "monospace" }}>
          <span style={{ background: "#4FD1BE", color: "#0A0E0E", padding: "6px 14px", borderRadius: 8 }}>GET</span>
          <span>{path}</span>
          <span style={{ marginLeft: "auto", color: "#4FD1BE", fontWeight: 700 }}>200 OK</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 120, fontWeight: 700, letterSpacing: -5, lineHeight: 1 }}>{title}</div>
          <div style={{ fontSize: 40, color: "#98A5A2", maxWidth: 980 }}>{subtitle}</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26, color: "#98A5A2", borderTop: "2px solid #1E2827", paddingTop: 24 }}>
          <span>{foot}</span>
          <span>jishnuap.in</span>
        </div>
      </div>
    ),
    ogSize,
  );
}
