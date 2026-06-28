import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site-config";

/* Imagem de compartilhamento social (Open Graph / Twitter card) gerada
 * dinamicamente — detectada automaticamente pelo Next.js e injetada em
 * openGraph.images e twitter.images. Apenas flexbox (limitação do next/og).
 * Cores espelham os tokens mira-black / mira-purple de globals.css. */

export const alt = siteConfig.name;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "96px",
        background:
          "radial-gradient(circle at 80% 20%, #6b4e9e 0%, #0d0d0f 60%)",
        color: "#ffffff",
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          fontSize: 28,
          letterSpacing: "0.35em",
          textTransform: "uppercase",
          color: "#c9b8e6",
        }}
      >
        Observatório de Pesquisa Inclusiva
      </div>
      <div
        style={{
          fontSize: 200,
          fontWeight: 800,
          letterSpacing: "0.05em",
          lineHeight: 1,
          marginTop: 24,
        }}
      >
        {siteConfig.brand}
      </div>
      <div
        style={{
          fontSize: 40,
          lineHeight: 1.3,
          marginTop: 32,
          maxWidth: 820,
          color: "#e6e0f0",
        }}
      >
        {siteConfig.tagline}
      </div>
    </div>,
    { ...size },
  );
}
