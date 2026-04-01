import { ImageResponse } from "next/og";
import { profile } from "@/data/portfolio";

export const runtime = "edge";
export const alt = "Surajit Maity portfolio preview";
export const size = {
  width: 1200,
  height: 630
};
export const contentType = "image/png";

export default function OpenGraphImage() {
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
          color: "#e6edf8",
          background:
            "radial-gradient(circle at 16% 10%, rgba(102,227,255,0.32), transparent 42%), radial-gradient(circle at 90% 14%, rgba(141,247,178,0.23), transparent 38%), linear-gradient(145deg, #06090f 0%, #101b30 100%)"
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "14px"
          }}
        >
          <div
            style={{
              width: "14px",
              height: "14px",
              borderRadius: "999px",
              backgroundColor: "#66e3ff"
            }}
          />
          <p style={{ margin: 0, fontSize: 28, letterSpacing: "0.16em", textTransform: "uppercase" }}>
            Portfolio
          </p>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          <h1 style={{ margin: 0, fontSize: 76, lineHeight: 1.05, fontWeight: 700 }}>{profile.name}</h1>
          <p style={{ margin: 0, fontSize: 36, color: "#9bb6dc" }}>{profile.title}</p>
          <p style={{ margin: 0, fontSize: 30, maxWidth: "960px", color: "#d2def4" }}>
            Building resilient automation frameworks and AI-assisted quality systems.
          </p>
        </div>

        <p style={{ margin: 0, fontSize: 26, color: "#84f5bd" }}>Playwright • WebdriverIO • TypeScript • AI Evals</p>
      </div>
    ),
    size
  );
}
