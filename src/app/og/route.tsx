import { ImageResponse } from "next/og";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const title = (searchParams.get("title") || "Made to last. Worn for life.").slice(0, 90);
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#154734",
          color: "#F7F7F6",
          padding: 80,
          fontFamily: "serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 44, letterSpacing: 8, color: "#D9D6CE" }}>ZARI</div>
        <div style={{ display: "flex", fontSize: 84, lineHeight: 1.1 }}>{title}</div>
        <div style={{ display: "flex", alignItems: "center" }}>
          <div style={{ width: 120, height: 3, background: "#B06A4F" }} />
          <div style={{ marginLeft: 24, fontSize: 28, color: "#D9D6CE" }}>Heritage clothing, made to last</div>
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
