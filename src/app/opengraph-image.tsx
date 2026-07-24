import { ImageResponse } from "next/og";

export const alt = "MAVARI Creative Studio — A creative studio for the long term";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        background: "#28384E",
        color: "#F7F4EE",
        display: "flex",
        flexDirection: "column",
        height: "100%",
        justifyContent: "space-between",
        padding: "72px 80px",
        width: "100%",
      }}
    >
      <div style={{ display: "flex", fontFamily: "serif", fontSize: 78, letterSpacing: "0.02em" }}>
        MAVARI
      </div>
      <div
        style={{
          display: "flex",
          fontFamily: "serif",
          fontSize: 64,
          lineHeight: 1.02,
          maxWidth: 850,
        }}
      >
        A creative studio
        <br />
        for the long term.
      </div>
      <div
        style={{
          color: "#D9D0C4",
          display: "flex",
          fontSize: 20,
          letterSpacing: "0.16em",
          textTransform: "uppercase",
        }}
      >
        Brand · Web · Creative Marketing
      </div>
    </div>,
    size,
  );
}
