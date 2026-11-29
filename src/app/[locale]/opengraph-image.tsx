import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";
import { isLocale } from "@/i18n";

export const alt = "Kaan Demiroğlu";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const loc = isLocale(locale) ? locale : "en";
  const line = { fontSize: 150, fontWeight: 900, lineHeight: 1 } as const;
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: "100%",
          height: "100%",
          background: "#f4efe6",
          color: "#141210",
          padding: 72,
        }}
      >
        <div style={{ fontSize: 34, color: "#4a443d" }}>{profile.location}</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={line}>KAAN</div>
          <div style={line}>DEMİROĞLU</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", fontSize: 40 }}>
          <div style={{ width: 64, height: 12, background: "#ff5b1f", marginRight: 24 }} />
          {profile.headline[loc]}
        </div>
      </div>
    ),
    size,
  );
}
