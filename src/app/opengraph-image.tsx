import { ImageResponse } from "next/og";

export const alt = "Dalini GBAGUIDI | Ingénieur Logiciel : Web, Mobile & Systèmes";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const SKILLS = ["React", "Next.js", "TypeScript", "Flutter", "API REST", "C/C++"];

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
          backgroundColor: "#FAFAFA",
          padding: "64px 72px",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        {/* Top accent bar */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "10px",
            backgroundColor: "#1D4ED8",
          }}
        />

        {/* Top row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: "68px",
              height: "68px",
              borderRadius: "16px",
              backgroundColor: "#0F172A",
              color: "#FFFFFF",
              fontSize: "26px",
              fontWeight: 700,
            }}
          >
            DG.
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              padding: "10px 20px",
              borderRadius: "999px",
              border: "1px solid #A7F3D0",
              backgroundColor: "#ECFDF5",
              color: "#065F46",
              fontSize: "20px",
              fontWeight: 600,
            }}
          >
            <div
              style={{
                width: "10px",
                height: "10px",
                borderRadius: "999px",
                backgroundColor: "#059669",
              }}
            />
            Disponible • Cotonou
          </div>
        </div>

        {/* Center copy */}
        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "22px",
              fontWeight: 700,
              letterSpacing: "0.14em",
              color: "#1D4ED8",
              textTransform: "uppercase",
            }}
          >
            Ingénieur Logiciel
          </div>
          <div
            style={{
              fontSize: "74px",
              fontWeight: 800,
              color: "#0F172A",
              lineHeight: 1.05,
              letterSpacing: "-0.02em",
            }}
          >
            Dalini GBAGUIDI
          </div>
          <div
            style={{
              fontSize: "30px",
              color: "#475569",
              lineHeight: 1.3,
              maxWidth: "900px",
            }}
          >
            Web moderne, applications multiplateformes, API REST et systèmes.
          </div>
        </div>

        {/* Bottom row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
            borderTop: "1px solid #E4E4E7",
            paddingTop: "28px",
          }}
        >
          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
            {SKILLS.map((skill) => (
              <div
                key={skill}
                style={{
                  padding: "8px 16px",
                  borderRadius: "8px",
                  border: "1px solid #E4E4E7",
                  backgroundColor: "#FFFFFF",
                  color: "#334155",
                  fontSize: "20px",
                  fontWeight: 600,
                }}
              >
                {skill}
              </div>
            ))}
          </div>
          <div
            style={{
              fontSize: "22px",
              fontWeight: 600,
              color: "#1D4ED8",
            }}
          >
            dalini-gbaguidi.vercel.app
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
