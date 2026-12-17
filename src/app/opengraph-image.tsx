import { ImageResponse } from "next/og";
import { profile } from "@/data/portfolio";

// Social preview card shown when your link is shared on LinkedIn, WhatsApp, X, etc.
export const alt = `${profile.name} — ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "radial-gradient(ellipse at 50% -20%, rgba(127,209,191,0.22), #0a0c10 60%)",
          color: "#e6e8ec",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 26, color: "#8a93a3" }}>
          <div style={{ width: 14, height: 14, borderRadius: 99, background: "#7fd1bf" }} />
          {profile.location}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 96, fontWeight: 600, letterSpacing: -3 }}>{profile.name}</div>
          <div style={{ fontSize: 40, color: "#7fd1bf", marginTop: 12 }}>{profile.role}</div>
        </div>
        <div style={{ fontSize: 26, color: "#8a93a3" }}>{profile.siteUrl.replace(/^https?:\/\//, "")}</div>
      </div>
    ),
    size,
  );
}
