export type SectionTheme = "dark" | "light" | "gray" | "purple";

export interface SectionDef {
  id: string;
  label: string;
  title: string;
  theme: SectionTheme;
  inNav: boolean;
}

export const siteConfig = {
  brand: "MIRA",
  /** Nome completo usado em title/OG/JSON-LD. */
  name: "MIRA — Observatório da sociedade brasileira",
  tagline:
    "Observatório voltado à análise e interpretação da sociedade brasileira.",
  /** Descrição padrão para metadata (reaproveita a tagline). */
  description:
    "Observatório voltado à análise e interpretação da sociedade brasileira.",
  /** Domínio de produção — base de todas as URLs absolutas (canonical, OG, sitemap). */
  url: "https://miraobs.com",
  email: "contato@miraobs.com",
  phone: "41 98467-5268",
  instagram: "https://www.instagram.com/jessica.cosa/",
  linkedin: "https://www.linkedin.com/in/j%C3%A9ssica-cosa/",
  /** Palavras-chave (PT-BR) para metadata. */
  keywords: [
    "observatório",
    "pesquisa inclusiva",
    "pesquisa qualitativa",
    "diversidade e inclusão",
    "acessibilidade",
    "comportamento de consumo",
    "inovação inclusiva",
    "sociedade brasileira",
    "Jéssica Cosa",
  ],
  /** Cores da marca (espelham os tokens mira-purple / mira-black de globals.css). */
  themeColor: "#6b4e9e",
  backgroundColor: "#0d0d0f",
} as const;

/**
 * Single source of truth for the home page sections (ordered as in image.png).
 * Consumed by `page.tsx` (to render the SectionWrappers) and by the navbar/footer.
 */
export const sections: SectionDef[] = [
  {
    id: "quem-somos",
    label: "Quem somos",
    title: "Quem somos",
    theme: "light",
    inNav: true,
  },
  {
    id: "nos-fazemos",
    label: "O que fazemos",
    title: "Nós fazemos",
    theme: "gray",
    inNav: true,
  },
  {
    id: "quando-nos-chamar",
    label: "Quando nos chamar",
    title: "Quando nos chamar",
    theme: "purple",
    inNav: true,
  },
  {
    id: "metodo",
    label: "Método",
    title: "Método M.I.R.A",
    theme: "light",
    inNav: true,
  },
  {
    id: "clientes",
    label: "Clientes",
    title: "Clientes",
    theme: "light",
    inNav: true,
  },
  {
    id: "parceiros",
    label: "Parceiros",
    title: "Parceiros",
    theme: "dark",
    inNav: false,
  },
  {
    id: "quem-faz",
    label: "Quem faz",
    title: "Quem faz",
    theme: "light",
    inNav: false,
  },
  {
    id: "contato",
    label: "Contato",
    title: "Vamos conversar?",
    theme: "light",
    inNav: true,
  },
];

export const navItems = sections.filter((section) => section.inNav);

/* ─────────────────────────── Conteúdo das seções ───────────────────────────
 * Copy extraída de image.png. Concentrado aqui para facilitar correções
 * (textos longos, nomes de clientes/parceiros que podem ter erro de OCR).
 * -------------------------------------------------------------------------- */

/** Hero. */
export const hero = {
  eyebrow: "Observatório de Pesquisa Inclusiva",
  headlineLines: ["Investigamos para INCLUIR.", "Observamos para TRANSFORMAR."],
  cta: "Entre em contato",
} as const;

/** Quem somos. */
export const about = {
  statement:
    "Somos um observatório voltado à análise e interpretação da sociedade brasileira.",
  paragraphs: [
    "Atuamos desde a investigação até a aplicação estratégica.",
    "Realizamos pesquisas para diferentes objetivos de negócio, integrando diversidade e inclusão como base metodológica.",
    "Atendemos empresas que buscam compreender pessoas, contextos e transformações para orientar decisões mais relevantes, responsáveis e conectadas com a realidade brasileira.",
  ],
} as const;

/** Nós fazemos. */
export const services: { title: string; description: string }[] = [
  {
    title: "Pesquisas",
    description:
      "Investigamos comportamentos, cultura e hábitos de consumo através de métodos qualitativos e quantitativos.",
  },
  {
    title: "Inovação inclusiva",
    description:
      "Te ajudamos na criação de novos produtos ou serviços. Analisamos ideias, conceitos e portfólio sob a ótica de inclusão e acessibilidade.",
  },
  {
    title: "Capacitações",
    description:
      "Treinamentos, capacitações e palestras sob medida para sua necessidade em temas relacionados a pesquisa e inclusão.",
  },
];

export type IconName =
  | "search"
  | "cursor"
  | "triangle"
  | "megaphone"
  | "mail"
  | "phone"
  | "instagram"
  | "linkedin";

/** Quando nos chamar. */
export const useCases: {
  title: string;
  description: string;
  icon: IconName;
}[] = [
  {
    title: "Investigação",
    description:
      "Entender mudanças de comportamento, mapear hábitos, expectativas e transformações sociais que podem impactar o seu negócio.",
    icon: "search",
  },
  {
    title: "Análise de portfólio",
    description:
      "Identificar oportunidades de inclusão, acessibilidade e diferenciação em produtos ou serviços existentes no mercado.",
    icon: "cursor",
  },
  {
    title: "Novo produto ou serviço",
    description:
      "Desenvolvimento de novos produtos ou serviços, validação de ideias e entendimento de usabilidade real.",
    icon: "triangle",
  },
  {
    title: "Capacitar pessoas",
    description:
      "Formar equipes para atendimento inclusivo em pesquisa e inovação, e tomada de decisão mais consciente.",
    icon: "megaphone",
  },
];

/** Método M.I.R.A. */
export const method = {
  subtitle: "(Metodologia Inclusiva para Representatividade e Acessibilidade)",
  body: "O Método MIRA foi desenvolvido a partir da metodologia autoral de Pesquisa Inclusiva criada por Jéssica Cosa, fundadora da MIRA_obs. A inclusão integra a estrutura metodológica que orienta como investigamos, analisamos e transformamos dados em decisões estratégicas.",
  diagramTitle: "Triangulação como pilar analítico",
  pillars: { top: "Pesquisa", left: "Estratégia", right: "Inclusão" },
} as const;

/** Clientes (placeholders de logo como texto). */
export const clients: string[] = [
  "Lubrizol",
  "Beyoung",
  "Caltime",
  "Alga",
  "Proprelette",
  "Nexa",
  "Sweety & Co",
  "Greenpower",
  "ABC",
];

/** Parceiros (nome — afiliação). */
export const partners: string[] = [
  "Alga Earth",
  "As Negas de Zinguidum",
  "Andrea Greca — Berfim",
  "Amanda Brasília",
  "Beatriz Santa Rita — Diversos Brasileiros",
  "Cassiane Albuquerque — Canal_a",
  "Tici Weber — Pesquisa de Consumo",
];

/** Quem faz. */
export const founder = {
  name: "Jéssica Cosa",
  bio: "A MIRA_obs é liderada por Jéssica Cosa, pesquisadora e consultora estratégica com mais de 10 anos de experiência em pesquisa qualitativa, comportamento de consumo e inclusão. Atuou em grandes empresas e institutos de pesquisa desenvolvendo projetos em inovação, produto e comunicação com base em diversidade e representatividade. Atualmente é pesquisadora no Laboratório de Neurociência do Consumo da UFPR, além de professora na ABEP, palestrante e criadora do primeiro curso de formação em Pesquisa Inclusiva do mercado brasileiro. Seu trabalho é reconhecido por premiações em design, inovação e diversidade.",
} as const;
