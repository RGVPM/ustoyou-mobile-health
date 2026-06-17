import { ImageResponse } from "next/og";
import { NAP, HOURS_SUMMARY } from "@/data/site";

export const alt =
  "Us To You Mobile Health — board-certified in-home medical care in San Antonio";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Branded default OG/Twitter card. System fonts only (no external fetch) so the
// route stays well under the 500KB bundle limit and builds offline.
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          backgroundColor: "#073a44",
          backgroundImage:
            "radial-gradient(900px 900px at 12% 0%, rgba(0,200,220,0.30), transparent 60%), radial-gradient(700px 700px at 95% 20%, rgba(255,122,89,0.28), transparent 62%), linear-gradient(160deg, #073a44, #0b5563)",
          color: "#f3fbfb",
          fontFamily: "sans-serif",
        }}
      >
        {/* Brand row */}
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 18,
              backgroundColor: "#0e7c86",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 40,
            }}
          >
            🏠
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 34, fontWeight: 700, lineHeight: 1.1 }}>
              {NAP.name}
            </span>
            <span style={{ fontSize: 20, color: "#b6d6da", letterSpacing: 4 }}>
              SAN ANTONIO · MOBILE HEALTH
            </span>
          </div>
        </div>

        {/* Headline */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          <span style={{ fontSize: 68, fontWeight: 800, lineHeight: 1.05, maxWidth: 980 }}>
            Personalized care from the comfort of your home
          </span>
          <span style={{ fontSize: 30, color: "#b6d6da", marginTop: 24 }}>
            Same-day sick visits · IV therapy · medical weight loss
          </span>
        </div>

        {/* Footer row */}
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <span
            style={{
              fontSize: 26,
              fontWeight: 700,
              color: "#0f2230",
              backgroundColor: "#ff7a59",
              padding: "12px 28px",
              borderRadius: 999,
            }}
          >
            {NAP.phoneDisplay}
          </span>
          <span style={{ fontSize: 22, color: "#b6d6da" }}>{HOURS_SUMMARY}</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
