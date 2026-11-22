import { ImageResponse } from "next/og";
import { hero, siteConfig } from "@/lib/site-config";

/* Imagem de compartilhamento social (Open Graph / Twitter card) gerada
 * dinamicamente — detectada automaticamente pelo Next.js e injetada em
 * openGraph.images e twitter.images. Apenas flexbox (limitação do next/og).
 * Cores espelham os tokens mira-white / mira-purple / mira-ink de globals.css. */

export const alt = siteConfig.name;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const purple = "#503b7c";

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "88px 96px",
        background: "#fefefe",
        color: "#231f2b",
        fontFamily: "sans-serif",
        borderBottom: `24px solid ${purple}`,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 20,
          fontSize: 26,
          fontWeight: 600,
          letterSpacing: "0.24em",
          textTransform: "uppercase",
          color: purple,
        }}
      >
        <div style={{ width: 64, height: 3, background: purple }} />
        {hero.eyebrow}
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          fontSize: 92,
          lineHeight: 1,
          letterSpacing: "-0.03em",
          marginTop: 36,
        }}
      >
        <span style={{ fontWeight: 300 }}>{hero.titleLead}</span>
        <span style={{ fontWeight: 700, color: purple }}>
          {hero.titleAccent}
        </span>
      </div>
      <div
        style={{
          fontSize: 36,
          fontWeight: 700,
          letterSpacing: "0.04em",
          marginTop: 48,
          color: purple,
        }}
      >
        {siteConfig.brand}
      </div>
    </div>,
    { ...size },
  );
}
