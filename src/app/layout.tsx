import type { Metadata, Viewport } from "next";
import { Josefin_Sans, Quicksand } from "next/font/google";
import { Providers } from "@/components/providers";
import { SiteJsonLd } from "@/components/seo/structured-data";
import { founder, siteConfig } from "@/lib/site-config";
import { themeScript } from "@/lib/theme";
import "./globals.css";

const josefin = Josefin_Sans({
  variable: "--font-josefin",
  subsets: ["latin"],
});

const quicksand = Quicksand({
  variable: "--font-quicksand",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.name,
    template: `%s — ${siteConfig.brand}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.brand,
  keywords: [...siteConfig.keywords],
  authors: [{ name: founder.name }],
  creator: founder.name,
  publisher: siteConfig.brand,
  category: "business",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/",
    siteName: siteConfig.brand,
    title: siteConfig.name,
    description: siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.name,
    description: siteConfig.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: siteConfig.themeColor,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // `data-theme` é aplicado pelo script antes da pintura (pode divergir do
    // HTML do servidor): suppressHydrationWarning só neste elemento.
    <html
      lang="pt-BR"
      className={`${josefin.variable} ${quicksand.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script
          // biome-ignore lint/security/noDangerouslySetInnerHtml: script fixo do tema (sem dado externo), precisa rodar antes da pintura
          dangerouslySetInnerHTML={{ __html: themeScript }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        {/* Sem JS as animações de entrada nunca disparam: mostra tudo direto. */}
        <noscript>
          <style>
            {
              "[data-reveal]{opacity:1!important;transform:none!important;clip-path:none!important}"
            }
          </style>
        </noscript>
        <a
          href="#conteudo"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:bg-mira-purple focus:px-4 focus:py-3 focus:font-display focus:text-sm focus:font-semibold focus:text-mira-white"
        >
          Pular para o conteúdo
        </a>
        <Providers>{children}</Providers>
        <SiteJsonLd />
      </body>
    </html>
  );
}
