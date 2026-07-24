import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    <div
      style={{
        alignItems: "center",
        background: "#28384E",
        color: "#F7F4EE",
        display: "flex",
        fontFamily: "serif",
        fontSize: 112,
        height: "100%",
        justifyContent: "center",
        width: "100%",
      }}
    >
      M
    </div>,
    size,
  );
}
