import { founder, siteConfig } from "@/lib/site-config";

/* Dados estruturados (JSON-LD / Schema.org) para melhor compreensão pelos
 * buscadores. Server Components — apenas serializam dados de `site-config.ts`.
 * Identificadores (@id) interligam os nós (Organization ↔ WebSite ↔ Person). */

const organizationId = `${siteConfig.url}/#organization`;
const websiteId = `${siteConfig.url}/#website`;
const personId = `${siteConfig.url}/#founder`;

/** Renderiza um nó JSON-LD como <script> no documento. */
function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD estático, sem entrada de usuário.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

/** Organization + WebSite — válidos em todo o site (renderizar no layout). */
export function SiteJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": organizationId,
        name: siteConfig.brand,
        alternateName: siteConfig.name,
        url: siteConfig.url,
        logo: `${siteConfig.url}/favicon.ico`,
        image: `${siteConfig.url}/opengraph-image`,
        description: siteConfig.description,
        email: siteConfig.email,
        telephone: siteConfig.phone,
        founder: { "@id": personId },
        sameAs: [siteConfig.instagram, siteConfig.linkedin],
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        name: siteConfig.name,
        url: siteConfig.url,
        inLanguage: "pt-BR",
        publisher: { "@id": organizationId },
      },
    ],
  };

  return <JsonLd data={data} />;
}

/** Person (Jéssica Cosa) — específico da home. */
export function PersonJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": personId,
    name: founder.name,
    description: founder.bio,
    jobTitle: "Pesquisadora e consultora estratégica",
    worksFor: { "@id": organizationId },
    url: siteConfig.url,
    sameAs: [siteConfig.instagram, siteConfig.linkedin],
  };

  return <JsonLd data={data} />;
}
