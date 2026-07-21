import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/constants/site-config";

export const alt = siteConfig.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          backgroundColor: "#0a1f44",
          backgroundImage: "linear-gradient(135deg, #0a1f44 0%, #0d2456 100%)",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            color: "#c9a227",
            fontSize: 32,
            fontWeight: 600,
            letterSpacing: 2,
            textTransform: "uppercase",
          }}
        >
          {siteConfig.court}
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 24,
            color: "#ffffff",
            fontSize: 72,
            fontWeight: 700,
            lineHeight: 1.1,
          }}
        >
          {siteConfig.fullName}
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 28,
            color: "rgba(255,255,255,0.75)",
            fontSize: 30,
            maxWidth: 900,
          }}
        >
          Criminal Defense &middot; Divorce &middot; Consumer &middot; Family
          Law &middot; Legal Consulting
        </div>
      </div>
    ),
    { ...size }
  );
}
