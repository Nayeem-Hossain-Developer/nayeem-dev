import { ImageResponse } from "next/og";

import { siteConfig } from "@data/site";

export const alt = `${siteConfig.name} — ${siteConfig.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "80px",
          background:
            "radial-gradient(circle at 15% 15%, rgba(139,92,246,0.55), transparent 45%), radial-gradient(circle at 85% 25%, rgba(34,211,238,0.40), transparent 45%), radial-gradient(circle at 55% 95%, rgba(244,114,182,0.35), transparent 45%), #07050f",
          color: "#e9e6f7",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div
            style={{
              width: "14px",
              height: "14px",
              borderRadius: "9999px",
              background: "#34d399",
            }}
          />
          <div style={{ fontSize: "26px", color: "#a9a3c4" }}>{siteConfig.availability}</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "82px",
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
            }}
          >
            {siteConfig.name}
          </div>
          <div
            style={{
              fontSize: "44px",
              fontWeight: 600,
              background:
                "linear-gradient(100deg, #c4b5fd 0%, #22d3ee 45%, #f472b6 90%)",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            {siteConfig.role}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: "26px",
            color: "#a9a3c4",
            borderTop: "1px solid rgba(255,255,255,0.12)",
            paddingTop: "28px",
          }}
        >
          <div>Next.js · React · Laravel · AWS · Docker</div>
          <div style={{ color: "#22d3ee" }}>{siteConfig.location.split("·")[0].trim()}</div>
        </div>
      </div>
    ),
    size,
  );
}
