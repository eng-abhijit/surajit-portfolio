import { ImageResponse } from "next/og";
import { profile } from "@/data/portfolio";

export const runtime = "edge";
export const alt = "Surajit Maity portfolio card";
export const size = {
  width: 1200,
  height: 675
};
export const contentType = "image/png";

export default function TwitterImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px",
          color: "#f3f6fd",
          background:
            "radial-gradient(circle at 14% 8%, rgba(102,227,255,0.3), transparent 40%), radial-gradient(circle at 88% 16%, rgba(141,247,178,0.22), transparent 40%), linear-gradient(145deg, #0a1222 0%, #152846 100%)"
        }}
      >
        <p style={{ margin: 0, fontSize: 30, letterSpacing: "0.16em", textTransform: "uppercase", color: "#84e8ff" }}>
          {profile.name}
        </p>
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <h1 style={{ margin: 0, fontSize: 72, lineHeight: 1.05 }}>{profile.title}</h1>
          <p style={{ margin: 0, fontSize: 34, maxWidth: "980px", color: "#d5e1f6" }}>
            Automation frameworks, API quality, and enterprise-grade AI evaluation workflows.
          </p>
        </div>
        <p style={{ margin: 0, fontSize: 28, color: "#8ef7b7" }}>surajitmaity.dev portfolio</p>
      </div>
    ),
    size
  );
}
