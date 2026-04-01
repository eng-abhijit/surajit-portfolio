import { ImageResponse } from "next/og";

export const runtime = "edge";
export const size = {
  width: 180,
  height: 180
};
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: "42px",
          color: "#f3f7ff",
          fontSize: 72,
          fontWeight: 700,
          background:
            "radial-gradient(circle at 20% 20%, rgba(140,226,255,0.35), transparent 42%), linear-gradient(145deg, #1678bf 0%, #0f9b83 100%)"
        }}
      >
        SM
      </div>
    ),
    size
  );
}
