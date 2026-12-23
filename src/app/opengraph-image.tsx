import { ImageResponse } from "next/og";

import { siteConfig } from "@/lib/data/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${siteConfig.name}: ${siteConfig.tagline}`;

const VIOLET = "#651FFF";
const ORANGE = "#FF9102";

/** Share image for LinkedIn, X, Slack and the rest: brand mark, headline, domain. */
export default function OpengraphImage() {
  const dot = (color: string) => (
    <div style={{ width: 18, height: 18, borderRadius: 9, background: color }} />
  );

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: VIOLET,
          color: "#FFFFFF",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 18,
              background: "#FFFFFF",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div style={{ display: "flex", flexWrap: "wrap", width: 44, gap: 8 }}>
              {dot(VIOLET)}
              {dot(ORANGE)}
              {dot(ORANGE)}
              {dot(VIOLET)}
            </div>
          </div>
          <div style={{ display: "flex", fontSize: 34, fontWeight: 700 }}>
            {siteConfig.name}
            <span style={{ color: ORANGE }}>.</span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              fontSize: 76,
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: -2,
              maxWidth: 980,
            }}
          >
            Find the top digital product design agencies
          </div>
          <div style={{ width: 220, height: 10, borderRadius: 5, background: ORANGE, marginTop: 28 }} />
          <div style={{ display: "flex", fontSize: 30, marginTop: 32, color: "rgba(255,255,255,0.88)" }}>
            Ranked on portfolio quality and verified client evidence.
          </div>
        </div>

        <div style={{ display: "flex", fontSize: 26, color: "rgba(255,255,255,0.75)" }}>
          {siteConfig.url.replace(/^https?:\/\//, "")}
        </div>
      </div>
    ),
    size,
  );
}
