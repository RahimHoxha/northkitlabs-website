import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${site.name} — ${site.tagline}`;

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
          backgroundColor: "#111318",
          padding: "72px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 14,
              backgroundColor: "#A5D6A7",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#111318",
              fontSize: 30,
              fontWeight: 700,
            }}
          >
            N
          </div>
          <div
            style={{
              color: "#F5F5F2",
              fontSize: 26,
              letterSpacing: "0.22em",
              fontWeight: 600,
            }}
          >
            NORTHKIT LABS
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "24px",
          }}
        >
          <div
            style={{
              color: "#F5F5F2",
              fontSize: 68,
              lineHeight: 1.08,
              fontWeight: 700,
              maxWidth: 940,
            }}
          >
            Custom software and AI systems your business runs on
          </div>
          <div style={{ color: "#777F8C", fontSize: 28, maxWidth: 820 }}>
            Senior-led delivery for European businesses · EU / CH data residency
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
          <div
            style={{
              width: 12,
              height: 12,
              borderRadius: 999,
              backgroundColor: "#A5D6A7",
            }}
          />
          <div style={{ color: "#A5D6A7", fontSize: 22 }}>northkitlabs.com</div>
        </div>
      </div>
    ),
    size,
  );
}
