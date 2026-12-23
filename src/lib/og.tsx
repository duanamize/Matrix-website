import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

// Brand palette for the generated image. CSS variables are not available to next/og.
const navy = "#06233d";
const orange = "#ee8a14";
const muted = "#3f566b";
const line = "#cbd5dd";

/** Open Graph card drawn as a title block: logo panel on the left, sheet data on the right. */
export async function renderOg({
  sheet,
  title,
  detail,
}: {
  sheet: string;
  title: string;
  detail: string;
}) {
  // White-background logo: Open Graph renderers do not reliably support transparency.
  const logo = await readFile(join(process.cwd(), "public/brand/logo-white-600.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    <div
      style={{ display: "flex", width: "100%", height: "100%", background: "#ffffff", padding: 36 }}
    >
      <div style={{ display: "flex", width: "100%", height: "100%", border: `3px solid ${navy}` }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 400,
            borderRight: `3px solid ${navy}`,
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
          <img src={logoSrc} height={360} />
        </div>
        <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              padding: "20px 36px",
              borderBottom: `2px solid ${line}`,
              fontSize: 24,
              color: muted,
              letterSpacing: 2,
            }}
          >
            <span>{site.locality.toUpperCase()} · DATA CENTER CONSULTANCY</span>
            <span style={{ color: navy }}>{sheet}</span>
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              flex: 1,
              padding: "0 36px",
            }}
          >
            <div style={{ width: 96, height: 10, background: orange, marginBottom: 28 }} />
            <div
              style={{
                fontSize: title.length > 48 ? 48 : 58,
                fontWeight: 700,
                color: navy,
                lineHeight: 1.1,
              }}
            >
              {title}
            </div>
          </div>
          <div
            style={{
              display: "flex",
              padding: "20px 36px",
              borderTop: `2px solid ${line}`,
              fontSize: 26,
              color: muted,
            }}
          >
            {detail}
          </div>
        </div>
      </div>
    </div>,
    ogSize,
  );
}
