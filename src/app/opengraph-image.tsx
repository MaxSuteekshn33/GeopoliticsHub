import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "#0a0b0a",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 140,
            height: 140,
            borderRadius: 28,
            background: "#92b57e",
            color: "#0a0f08",
            fontSize: 84,
            fontWeight: 800,
          }}
        >
          G
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 40,
            fontSize: 64,
            fontWeight: 800,
            color: "#e9e7e0",
            letterSpacing: -1,
          }}
        >
          Geopolitics<span style={{ color: "#92b57e" }}>Hub</span>
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 20,
            fontSize: 28,
            fontWeight: 500,
            color: "#8b9086",
          }}
        >
          Geopolitics, simplified.
        </div>
      </div>
    ),
    { ...size }
  );
}
