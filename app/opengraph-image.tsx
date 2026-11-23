import { ImageResponse } from "next/og";

export const alt = "Kenz Salih · Full-stack developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 80, background: "#0d1017", color: "#f7f3ed", fontFamily: "serif" }}>
        <div style={{ display: "flex", fontSize: 28, letterSpacing: 6, textTransform: "uppercase", color: "#e9a944", fontFamily: "monospace" }}>Portfolio</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 112, lineHeight: 1 }}>Kenz Salih</div>
          <div style={{ marginTop: 28, fontSize: 40, color: "#a3abb8", fontFamily: "sans-serif" }}>Full-stack · ERP & Ops · Mobile</div>
        </div>
        <div style={{ display: "flex", height: 6, width: 160, background: "#e9a944", borderRadius: 3 }} />
      </div>
    ),
    size,
  );
}
