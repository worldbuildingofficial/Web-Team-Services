import { ImageResponse } from "next/og";

export const alt =
  "Web Team Services | Web Development, E-Commerce, Apps & SEO in Ongole";
export const size = { width: 1200, height: 630 };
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
          padding: "72px",
          background: "linear-gradient(135deg, #0B1326 0%, #101B35 55%, #1B2E59 100%)",
          color: "#FFFFFF",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          <div
            style={{
              width: "56px",
              height: "56px",
              borderRadius: "14px",
              background: "#3978DB",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "24px",
              fontWeight: 800,
              color: "#FFFFFF",
            }}
          >
            WT
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: "26px", fontWeight: 800, letterSpacing: "0.04em" }}>
              Web Team Services
            </span>
            <span style={{ fontSize: "15px", color: "#93C5FD", letterSpacing: "0.14em" }}>
              ONGOLE · ANDHRA PRADESH · INDIA
            </span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px", maxWidth: "960px" }}>
          <div style={{ fontSize: "54px", fontWeight: 800, lineHeight: 1.12 }}>
            Web Development, E-Commerce, Apps &amp; SEO in Ongole
          </div>
          <div style={{ fontSize: "24px", color: "#CBD5E1", lineHeight: 1.4 }}>
            Custom website development, e-commerce stores, mobile app building, WhatsApp integration, and SEO services.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(255,255,255,0.16)",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#93C5FD",
          }}
        >
          <span>Building Digital Solutions. Empowering Businesses.</span>
          <span>+91-9989173897</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
