import { ImageResponse } from "next/og";

// iOS home-screen / PWA touch icon. SVG favicon (app/icon.svg) covers browser
// tabs; this PNG covers platforms that need a raster apple-touch-icon.
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 120,
          fontWeight: 800,
          color: "#ffffff",
          borderRadius: 40,
          background: "linear-gradient(135deg, #818CF8 0%, #4F46E5 55%, #4338CA 100%)",
        }}
      >
        B
      </div>
    ),
    { ...size },
  );
}
