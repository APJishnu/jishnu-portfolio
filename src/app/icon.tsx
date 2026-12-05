import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "linear-gradient(135deg, #0A6A66 0%, #2D7F5E 50%, #B4601A 100%)", color: "#FFFFFF", fontSize: 38, fontWeight: 700, borderRadius: 18, fontFamily: "sans-serif" }}>
        J
      </div>
    ),
    size,
  );
}
