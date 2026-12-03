import { ImageResponse } from "next/og"
import { profile } from "@/data/portfolio"

export const alt = `${profile.name} — ${profile.role}`
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0a0a0a",
          backgroundImage:
            "radial-gradient(circle at 78% 15%, rgba(255,255,255,0.12), transparent 55%)",
          color: "#fafafa",
          padding: "72px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div
            style={{
              display: "flex",
              width: "48px",
              height: "48px",
              borderRadius: "12px",
              border: "1px solid rgba(255,255,255,0.18)",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "26px",
              fontStyle: "italic",
            }}
          >
            A
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: "24px", fontWeight: 600 }}>
              {profile.brand}
            </div>
            <div
              style={{
                fontSize: "15px",
                color: "#a1a1aa",
                letterSpacing: "0.22em",
                textTransform: "uppercase",
              }}
            >
              {profile.role}
            </div>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "82px",
              fontWeight: 600,
              letterSpacing: "-0.03em",
              lineHeight: 1.05,
            }}
          >
            {profile.name}
          </div>
          <div style={{ display: "flex", fontSize: "34px", color: "#a1a1aa" }}>
            <span>I design and build software</span>
            <span
              style={{ fontStyle: "italic", color: "#fafafa", marginLeft: "14px" }}
            >
              end to end.
            </span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: "22px",
            color: "#a1a1aa",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <div
              style={{
                width: "10px",
                height: "10px",
                borderRadius: "999px",
                background: "#fafafa",
              }}
            />
            <span>{profile.location}</span>
          </div>
          <div>coderheem.dev</div>
        </div>
      </div>
    ),
    { ...size }
  )
}
