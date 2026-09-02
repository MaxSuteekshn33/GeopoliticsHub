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
          background: "#0e100c",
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
            background: "#86cf70",
            color: "#0c1509",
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
            color: "#edf0e7",
            letterSpacing: -1,
          }}
        >
          Geopolitics<span style={{ color: "#86cf70" }}>Hub</span>
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 20,
            fontSize: 28,
            fontWeight: 500,
            color: "#9aa392",
          }}
        >
          Geopolitics, simplified.
        </div>
      </div>
    ),
    { ...size }
  );
}
