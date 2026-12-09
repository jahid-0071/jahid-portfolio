import { ImageResponse } from "next/og";
import { SITE_CONFIG } from "@/config/site";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px",
          background: "#06070A",
          color: "#F4F6FB",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          <div
            style={{
              width: "56px",
              height: "56px",
              borderRadius: "12px",
              border: "2px solid #38BDF8",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "24px",
              fontWeight: 700,
              color: "#38BDF8",
            }}
          >
            {SITE_CONFIG.brand.monogram}
          </div>
          <span
            style={{
              fontSize: "20px",
              color: "#94A3B8",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
            }}
          >
            {SITE_CONFIG.brand.title}
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div style={{ fontSize: "64px", fontWeight: 700, lineHeight: 1.08 }}>
            {SITE_CONFIG.brand.fullName}
          </div>
          <div style={{ fontSize: "30px", color: "#38BDF8" }}>
            Exploring ideas. Engineering possibilities.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: "20px",
            color: "#94A3B8",
            borderTop: "1px solid rgba(255,255,255,0.12)",
            paddingTop: "24px",
          }}
        >
          <span>{SITE_CONFIG.brand.university}</span>
          <span>Expected Graduation: {SITE_CONFIG.brand.expectedGraduation}</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
