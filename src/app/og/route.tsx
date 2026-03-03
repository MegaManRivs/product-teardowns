import { ImageResponse } from "next/og";

export const runtime = "edge";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);

  const appName = searchParams.get("appName") ?? searchParams.get("title") ?? "Product Teardowns";
  const score = searchParams.get("score") ?? "72/100";
  const tagsParam = searchParams.get("tags") ?? "Research,UX,Onboarding";
  const tags = tagsParam
    .split(",")
    .map((tag) => tag.trim())
    .filter(Boolean)
    .slice(0, 4);

  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0d0d0d",
          color: "#f2f0eb",
          padding: "64px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: "-160px",
            top: "-120px",
            width: "720px",
            height: "420px",
            borderRadius: "999px",
            background:
              "radial-gradient(ellipse, rgba(232,160,48,0.24) 0%, rgba(232,160,48,0.0) 70%)",
          }}
        />

        <div style={{ display: "flex", flexDirection: "column", gap: "22px", position: "relative", zIndex: 2 }}>
          <p
            style={{
              margin: 0,
              fontFamily: "monospace",
              fontSize: 26,
              letterSpacing: "0.24em",
              textTransform: "uppercase",
              color: "#e8a030",
            }}
          >
            Product Teardown
          </p>

          <h1
            style={{
              margin: 0,
              fontFamily: "serif",
              fontStyle: "italic",
              fontSize: 94,
              lineHeight: 1,
              letterSpacing: "-0.04em",
              color: "#e8a030",
              maxWidth: "820px",
            }}
          >
            {appName}
          </h1>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", position: "relative", zIndex: 2 }}>
          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", maxWidth: "760px" }}>
            {tags.map((tag) => (
              <span
                key={tag}
                style={{
                  border: "1px solid rgba(232,160,48,0.35)",
                  background: "rgba(232,160,48,0.12)",
                  borderRadius: 999,
                  padding: "10px 16px",
                  fontFamily: "monospace",
                  fontSize: 18,
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                  color: "#e8a030",
                }}
              >
                {tag}
              </span>
            ))}
          </div>

          <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "8px" }}>
            <p
              style={{
                margin: 0,
                fontFamily: "serif",
                fontSize: 90,
                lineHeight: 1,
                color: "#e8a030",
              }}
            >
              {score}
            </p>
            <p
              style={{
                margin: 0,
                fontFamily: "monospace",
                fontSize: 22,
                color: "#9e9b94",
              }}
            >
              producteardowns.com
            </p>
          </div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    },
  );
}
