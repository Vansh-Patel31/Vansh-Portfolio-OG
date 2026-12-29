import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const alt = "Vansh Patel | Full-Stack, Mobile & Desktop Engineer";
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
          padding: "72px 80px",
          background: "#07080a",
          backgroundImage:
            "radial-gradient(circle at 80% 25%, rgba(34, 211, 238, 0.18), transparent 45%), radial-gradient(circle at 18% 85%, rgba(56, 189, 248, 0.12), transparent 40%)",
          color: "#f4f6f9",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <span
            style={{
              fontSize: 22,
              fontWeight: 600,
              letterSpacing: "0.18em",
              color: "#22d3ee",
              textTransform: "uppercase",
            }}
          >
            /portfolio · 2026
          </span>
          <span
            style={{
              fontSize: 20,
              color: "#94a3b8",
              border: "1px solid #1f242e",
              background: "#0e1014",
              padding: "10px 20px",
              borderRadius: "999px",
            }}
          >
            github.com/Vansh-Patel31
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontSize: 112,
              fontWeight: 900,
              letterSpacing: "-0.04em",
              lineHeight: 0.95,
            }}
          >
            <span style={{ color: "#f4f6f9", marginRight: "24px" }}>VANSH</span>
            <span style={{ color: "#22d3ee" }}>PATEL</span>
          </div>
          <p
            style={{
              marginTop: 28,
              fontSize: 32,
              color: "#cbd5e1",
              maxWidth: 820,
            }}
          >
            Full-Stack Web, Mobile & Desktop Engineer
          </p>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "28px",
            fontSize: 20,
            color: "#64748b",
            letterSpacing: "0.14em",
            textTransform: "uppercase",
          }}
        >
          <span>Next.js</span>
          <span style={{ color: "#22d3ee" }}>•</span>
          <span>TypeScript</span>
          <span style={{ color: "#22d3ee" }}>•</span>
          <span>Android</span>
          <span style={{ color: "#22d3ee" }}>•</span>
          <span>Desktop POS</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
