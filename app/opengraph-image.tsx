import { ImageResponse } from "next/og";
import { SITE } from "@/lib/seo";

// Social share card (used for Open Graph + Twitter). 1200x630 is the standard.
export const alt = "Bolo English — Learn English in Gujarati & Hindi";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "center",
          padding: "80px",
          background: "linear-gradient(135deg, #4338CA 0%, #4F46E5 45%, #6366F1 100%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        {/* Mark */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 132,
            height: 132,
            borderRadius: 36,
            background: "rgba(255,255,255,0.14)",
            border: "4px solid rgba(255,255,255,0.35)",
            fontSize: 86,
            fontWeight: 800,
            marginBottom: 40,
          }}
        >
          B
        </div>
        <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.05 }}>
          Bolo English
        </div>
        <div style={{ fontSize: 40, fontWeight: 600, marginTop: 20, color: "#C7D2FE" }}>
          Learn English — explained in Gujarati &amp; Hindi
        </div>
        <div
          style={{
            display: "flex",
            gap: 16,
            marginTop: 48,
            fontSize: 28,
            fontWeight: 600,
          }}
        >
          <span style={{ background: "#22C55E", padding: "10px 24px", borderRadius: 9999 }}>
            Free
          </span>
          <span style={{ background: "rgba(255,255,255,0.16)", padding: "10px 24px", borderRadius: 9999 }}>
            Lessons · Quizzes · AI Tutor
          </span>
        </div>
      </div>
    ),
    { ...size },
  );
}
