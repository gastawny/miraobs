import { type RichText, toPlainText } from "@/lib/rich-text";

export type SectionTheme = "light" | "mist" | "purple";

export interface SectionDef {
  id: string;
  label: string;
  theme: SectionTheme;
  inNav: boolean;
}

export const siteConfig = {
  brand: "MIRA_obs",
  /** Nome completo usado em title/OG/JSON-LD. */
  name: "MIRA_obs — Pesquisa, Estratégia e Inclusão",
  tagline: "Pesquisa · Estratégia · Inclusão",
  /** Descrição padrão para metadata (frase do hero). */
  description:
    "Pesquisa de mercado e consultoria estratégica que conecta comportamento do consumidor, negócios e inclusão para transformar informações em decisões.",
  /** Domínio de produção — base de todas as URLs absolutas (canonical, OG, sitemap). */
  url: "https://miraobs.com",
  /** Como o domínio aparece escrito na página. */
  displayUrl: "www.miraobs.com",
  logo: "/images/mira-obs-logo.png",
  email: "contato@miraobs.com",
  phone: "(41) 98467-5268",
  whatsappUrl: "https://wa.me/5541984675268",
  instagram: "https://www.instagram.com/jessica.cosa/",
  linkedin: "https://www.linkedin.com/in/j%C3%A9ssica-cosa/",
  /** Palavras-chave (PT-BR) para metadata. */
  keywords: [
    "pesquisa de mercado",
    "consultoria estratégica",
    "pesquisa inclusiva",
    "comportamento do consumidor",
    "embalagens acessíveis",
    "inovação inclusiva",
    "diversidade e inclusão",
    "acessibilidade",
    "Método M.I.R.A.",
    "Jéssica Cosa",
  ],
  /** Cores da marca (espelham os tokens mira-purple / mira-white de globals.css). */
  themeColor: "#503b7c",
  backgroundColor: "#fefefe",
} as const;

/**
 * Fonte única das seções da home: ordem, tema do `SectionWrapper` e presença
 * na navbar. Cada seção lê o próprio registro via `sectionsById`.
 */
export const sections = [
  { id: "topo", label: "Início", theme: "light", inNav: false },
  { id: "clientes", label: "Clientes", theme: "purple", inNav: false },
  { id: "quem-somos", label: "Quem somos", theme: "light", inNav: false },
  { id: "solucoes", label: "Soluções", theme: "mist", inNav: true },
  { id: "embalagens", label: "Embalagens", theme: "light", inNav: true },
  { id: "quando", label: "Quando nos chamar", theme: "mist", inNav: false },
  { id: "cases", label: "Cases", theme: "light", inNav: true },
  { id: "experiencia", label: "Experiência", theme: "mist", inNav: true },
  { id: "metodo", label: "Método M.I.R.A.", theme: "light", inNav: false },
  { id: "movimento", label: "Em movimento", theme: "purple", inNav: false },
  { id: "parceiros", label: "Parceiros", theme: "light", inNav: false },
  { id: "contato", label: "Contato", theme: "mist", inNav: false },
] as const satisfies readonly SectionDef[];

export type SectionId = (typeof sections)[number]["id"];

export const sectionsById = Object.fromEntries(
  sections.map((section) => [section.id, section]),
) as Record<SectionId, SectionDef>;

export const navItems = sections.filter((section) => section.inNav);

/** CTA fixo da navbar. */
export const navCta = { label: "Vamos conversar", href: "#contato" } as const;

/** Colunas de links do rodapé (âncoras da home como `/#id`). */
export const footerNav: {
  title: string;
  links: { label: string; href: string }[];
}[] = [
  {
    title: "Soluções",
    links: [
      { label: "Pesquisa", href: "/#solucoes" },
      { label: "Estratégia", href: "/#solucoes" },
      { label: "Inclusão", href: "/#solucoes" },
      { label: "Embalagens", href: "/#embalagens" },
    ],
  },
  {
    title: "A MIRA",
    links: [
      { label: "Quem somos", href: "/#quem-somos" },
      { label: "Cases", href: "/#cases" },
      { label: "Experiência", href: "/#experiencia" },
      { label: "Método M.I.R.A.", href: "/#metodo" },
    ],
  },
];

/* ─────────────────────────── Conteúdo das seções ───────────────────────────
 * Copy do design "MIRA — Nova LP". Campos marcados como opcionais (`?`) estão
 * vazios de propósito: o componente só renderiza o que estiver preenchido.
 * Basta preencher aqui para o conteúdo aparecer no site.
 * -------------------------------------------------------------------------- */

/** Hero. */
export const hero = {
  eyebrow: "Pesquisa · Estratégia · Inclusão",
  titleLead: "Investigamos mercados.",
  titleAccent: "Transformamos decisões.",
  description: siteConfig.description,
  primaryCta: { label: "Conheça nossas soluções", href: "#solucoes" },
  secondaryCta: { label: "Vamos conversar", href: "#contato" },
  stats: [
    { value: "12+", label: "anos de experiência" },
    { value: "3", label: "frentes integradas" },
    { value: "M.I.R.A.", label: "metodologia proprietária", light: true },
  ],
  badge: "Pesquisa inclusiva",
  mainPhotoLabel: "Espaço para foto principal",
  secondaryPhotoLabel: "Espaço para foto secundária",
} as const;

/** Faixa de clientes. */
export const clients = {
  title: "Marcas que confiam no nosso trabalho",
  names: [
    "Lubrizol",
    "Beyoung",
    "Caltime",
    "Alga",
    "Proprelette",
    "Nexa",
    "Sweety & Co",
    "Greenpower",
    "ABC",
  ],
} as const;

/** Quem somos. */
export const about: {
  eyebrow: string;
  statement: RichText;
  pillars: { title: string; description: string }[];
} = {
  eyebrow: "Quem somos",
  statement: [
    "Investigamos mercados, ",
    { strong: "identificamos oportunidades" },
    " e apoiamos empresas no desenvolvimento de produtos, serviços e estratégias mais conectados às ",
    { strong: "necessidades das pessoas." },
  ],
  pillars: [
    {
      title: "Pesquisa aplicada",
      description:
        "Conhecimento sobre consumidores transformado em recomendações para negócios.",
    },
    {
      title: "Projetos personalizados",
      description: "Metodologias e equipes adaptadas a cada desafio.",
    },
    {
      title: "Perspectiva inclusiva",
      description:
        "Diferentes perfis e experiências considerados na investigação e na estratégia.",
    },
  ],
};

/** Nossas soluções (colunas que se expandem). */
export const solutions: {
  eyebrow: string;
  title: RichText;
  intro: string;
  items: {
    label: string;
    tagline: string;
    description: string;
    items: string[];
  }[];
} = {
  eyebrow: "Nossas soluções",
  title: ["Três frentes, ", { strong: "um mesmo propósito." }],
  intro:
    "Combinamos Pesquisa, Estratégia e Inclusão para apoiar decisões de negócio. Clique em cada frente para ver os detalhes.",
  items: [
    {
      label: "Pesquisa",
      tagline: "Compreender para decidir.",
      description:
        "Investigamos consumidores, marcas e mercados por meio de diferentes metodologias.",
      items: [
        "Pesquisas qualitativas e quantitativas",
        "Comportamento e hábitos de consumo",
        "Imagem, lembrança e preferência de marca",
        "Testes de produtos, conceitos e serviços",
        "Pesquisas de satisfação e NPS",
        "Desk Research e comunidades online",
      ],
    },
    {
      label: "Estratégia",
      tagline: "Conhecimento que orienta decisões.",
      description:
        "Transformamos informações em oportunidades para produtos, serviços e negócios.",
      items: [
        "Consultoria estratégica",
        "Análise de mercado e tendências",
        "Análise de portfólio",
        "Apoio ao desenvolvimento e à inovação de produtos",
        "Avaliação de produtos e serviços",
        "Workshops estratégicos e cocriação",
      ],
    },
    {
      label: "Inclusão",
      tagline: "Diferentes perspectivas ampliam possibilidades.",
      description:
        "Apoiamos empresas na construção de soluções mais inclusivas, acessíveis e representativas.",
      items: [
        "Pesquisa Inclusiva e Método M.I.R.A.",
        "Consultoria em inovação inclusiva",
        "Acessibilidade de produtos e embalagens",
        "Estudos com públicos diversos",
        "Palestras, treinamentos e capacitações",
        "Workshops sobre diversidade, consumo e inclusão",
      ],
    },
  ],
};

/** Embalagens. */
export const packaging: {
  eyebrow: string;
  title: RichText;
  subtitle: string;
  body: string;
  items: { title: string; description: string }[];
  cta: { label: string; href: string };
} = {
  eyebrow: "Nossa especialidade",
  title: ["Embalagens mais ", { strong: "inclusivas e acessíveis." }],
  subtitle:
    "Do portfólio que você já tem à embalagem que você ainda vai criar.",
  body: "Apoiamos empresas na avaliação e no desenvolvimento de embalagens, identificando barreiras e oportunidades de acessibilidade, inclusão e usabilidade.",
  items: [
    {
      title: "Análise de portfólio",
      description: "Barreiras e oportunidades nas embalagens existentes.",
    },
    {
      title: "Testes com diferentes públicos",
      description: "Interação, usabilidade e experiência de uso.",
    },
    {
      title: "Pesquisa inclusiva",
      description:
        "Necessidades e expectativas que orientam o desenvolvimento.",
    },
    {
      title: "Consultoria estratégica",
      description:
        "Recomendações para novas soluções e evolução de embalagens.",
    },
  ],
  cta: { label: "Vamos avaliar seu projeto", href: "#contato" },
};

/** Quando nos chamar (índice de verbos). */
export const useCases: {
  eyebrow: string;
  title: RichText;
  intro: string;
  items: { verb: string; object: string; description: string }[];
  cta: { title: RichText; label: string; href: string };
} = {
  eyebrow: "Quando nos chamar?",
  title: [
    "Seu negócio tem perguntas. ",
    { strong: "A MIRA ajuda a encontrar respostas." },
  ],
  intro:
    "Sete situações em que a pesquisa, a estratégia e a inclusão fazem diferença na decisão.",
  items: [
    {
      verb: "Conhecer",
      object: "consumidores",
      description: "Compreender hábitos, necessidades e fatores de escolha.",
    },
    {
      verb: "Avaliar",
      object: "marcas",
      description:
        "Investigar lembrança, imagem, preferência e posicionamento.",
    },
    {
      verb: "Identificar",
      object: "oportunidades",
      description: "Compreender mercados, tendências e transformações sociais.",
    },
    {
      verb: "Desenvolver",
      object: "produtos",
      description: "Pesquisar, testar e aprimorar produtos e serviços.",
    },
    {
      verb: "Medir",
      object: "satisfação",
      description: "Avaliar experiências, relacionamentos e NPS.",
    },
    {
      verb: "Avançar",
      object: "em inclusão",
      description:
        "Identificar barreiras e desenvolver soluções mais acessíveis.",
    },
    {
      verb: "Capacitar",
      object: "equipes",
      description:
        "Promover conhecimento sobre pesquisa, comportamento e inclusão.",
    },
  ],
  cta: {
    title: ["O que precisa entrar ", { strong: "na sua MIRA?" }],
    label: "Vamos conversar",
    href: "#contato",
  },
};

export interface CaseStudy {
  tag: string;
  title: string;
  summary: string;
  /** Contexto e questão de negócio que motivou o projeto. */
  challenge?: string;
  /** Metodologias, consultoria, atividades e responsabilidades da MIRA. */
  role?: string;
  /** Conhecimento produzido, recomendações e aplicações estratégicas. */
  contribution?: string;
  /** Link de saída (ex.: e-book). O botão só aparece se existir. */
  link?: { label: string; href: string };
}

/** Cases (visualizador). */
export const cases: {
  eyebrow: string;
  title: RichText;
  intro: string;
  items: CaseStudy[];
} = {
  eyebrow: "A MIRA na prática",
  title: ["Da pergunta de negócio à ", { strong: "recomendação estratégica." }],
  intro:
    "Conheça alguns desafios que transformamos em projetos de pesquisa, consultoria e inclusão.",
  items: [
    {
      tag: "Estratégia | Consultoria",
      title:
        "Apoiar uma marca de cosméticos na criação de uma linha para pele madura",
      summary:
        "Consultoria estratégica com abordagem 360°, integrando pesquisa com consumidoras, direcionamentos para testes de produto, interlocução com agência de branding, análise de embalagens e comunicação inclusiva.",
    },
    {
      tag: "Pesquisa quantitativa",
      title: "Avaliar a aceitação de um novo produto no mercado",
      summary:
        "Pesquisa quantitativa presencial no setor de higiene para hotelaria, investigando a percepção de consumidores sobre uma inovação antes de seu lançamento e apoiando decisões de posicionamento.",
    },
    {
      tag: "Inclusão | Capacitação",
      title: "Temas de diversidade e inclusão como estratégia de negócio",
      summary:
        "Desenvolvimento de palestras corporativas personalizadas sobre inclusão e acessibilidade, Outubro Rosa e a jornada das mulheres no mercado de trabalho.",
    },
    {
      tag: "Inclusão | Embalagens",
      title: "Design universal e acessibilidade nas embalagens brasileiras",
      summary:
        "Contribuição técnica para a criação de um e-book da ABRE (Associação Brasileira de Embalagem), dedicado à inclusão e à acessibilidade no desenvolvimento de embalagens.",
      // Preencher com a URL do e-book para exibir o botão:
      // link: { label: "Acesse o e-book da ABRE", href: "https://…" },
    },
    {
      tag: "Pesquisa qualitativa",
      title:
        "Investigar a relação de mulheres acima de 45 anos com o mercado da moda",
      summary:
        "Pesquisa qualitativa sobre hábitos de consumo, representatividade e expectativas desse público em relação às marcas e à comunicação do setor de moda brasileiro.",
    },
    {
      tag: "Pesquisa de satisfação | NPS",
      title: "Avaliar a satisfação de clientes no setor do agronegócio",
      summary:
        "Pesquisa de satisfação e NPS para uma empresa de fertilizantes, investigando a experiência de clientes e revendedores e identificando oportunidades de melhoria no relacionamento comercial.",
    },
  ],
};

/** Nossa experiência (fundadora). */
export const experience: {
  eyebrow: string;
  title: RichText;
  bio: RichText;
  years: string;
  yearsLabel: string;
  portraitLabel: string;
  highlightsTitle: string;
  highlights: { project: string; org: string }[];
  highlightsNote: string;
} = {
  eyebrow: "Nossa experiência",
  title: [
    "Experiência que conecta ",
    { strong: "pesquisa, produto e inovação." },
  ],
  bio: [
    "A MIRA_obs é fundada e liderada por ",
    { strong: "Jéssica Cosa" },
    ", pesquisadora e consultora estratégica com mais de 12 anos de experiência em pesquisa de mercado, comportamento do consumidor e inovação inclusiva. Sua trajetória inclui passagens pela Brain Inteligência Estratégica e pelo Grupo Boticário, com atuação em pesquisa, desenvolvimento de produtos e projetos de inovação inclusiva. É professora, palestrante e pesquisadora, com participação em projetos reconhecidos por premiações nacionais de design e inovação.",
  ],
  years: "12+",
  yearsLabel: "anos de experiência",
  portraitLabel: "Espaço para retrato de Jéssica Cosa",
  highlightsTitle: "Experiências profissionais em destaque",
  highlights: [
    {
      project: "Acessórios Inclusivos de Beleza",
      org: "Grupo Boticário e Mercur",
    },
    { project: "Pincéis Acessíveis", org: "Grupo Boticário" },
    { project: "Comunidade Beleza Livre", org: "Grupo Boticário e Ipsos" },
  ],
  highlightsNote:
    "Projetos desenvolvidos durante a trajetória profissional da fundadora.",
};

/** Fundadora — usada no JSON-LD (Person). */
export const founder = {
  name: "Jéssica Cosa",
  jobTitle: "Pesquisadora e consultora estratégica",
  bio: toPlainText(experience.bio),
} as const;

/** Método M.I.R.A. */
export const method = {
  eyebrow: "Método proprietário",
  acronym: [
    { initial: "M", rest: "etodologia" },
    { initial: "I", rest: "nclusiva para" },
    { initial: "R", rest: "epresentatividade e" },
    { initial: "A", rest: "cessibilidade" },
  ],
  body: "Uma metodologia própria que integra pesquisa, estratégia e inclusão para compreender diferentes perfis de consumidores, identificar barreiras e oportunidades e apoiar decisões mais abrangentes.",
  diagram: {
    label:
      "Diagrama: três círculos sobrepostos, Pesquisa, Estratégia e Inclusão, com o Método M.I.R.A. na interseção",
    top: "Pesquisa",
    left: "Inclusão",
    right: "Estratégia",
    center: "M.I.R.A.",
  },
  steps: [
    "Compreender diferentes perfis de consumidores",
    "Identificar barreiras e oportunidades",
    "Apoiar decisões mais abrangentes",
  ],
} as const;

/** A MIRA em movimento (agenda). */
export const events: {
  eyebrow: string;
  title: RichText;
  intro: string;
  photoLabel: string;
  items: { name: string; description: string; kind: string; year?: string }[];
} = {
  eyebrow: "A MIRA em movimento",
  title: [
    "Conhecimento que circula. ",
    { strong: "Experiências que fortalecem." },
  ],
  intro:
    "Participamos de eventos, debates e iniciativas que conectam pesquisa, mercado, inovação e inclusão.",
  photoLabel: "Espaço para foto de palestra ou evento",
  items: [
    {
      name: "EmbalaMundi",
      description:
        "Mediação de painel sobre acessibilidade e inclusão nas embalagens.",
      kind: "Painel",
    },
    {
      name: "Prêmio ABRE",
      description: "Participação como jurada e na cerimônia de premiação.",
      kind: "Júri",
    },
    {
      name: "Impact Hub",
      description:
        "Participação em iniciativas e eventos de inovação e negócios.",
      kind: "Eventos",
    },
    {
      name: "Empapel",
      description:
        "Palestra sobre acessibilidade e o potencial do papel nas embalagens.",
      kind: "Palestra",
    },
    {
      name: "ABRE",
      description:
        "Participação em iniciativas técnicas sobre inclusão e acessibilidade em embalagens.",
      kind: "Técnico",
    },
  ],
};

/** Parceiro: o título do card é `name` (ou `org`, se não houver nome). */
export interface Partner {
  name?: string;
  org?: string;
  /** O que faz, em uma linha. */
  role?: string;
}

export interface Testimonial {
  quote: string;
  name: string;
  /** "Cargo, Empresa". */
  role: string;
}

/** Parceiros e depoimentos. */
export const partners: {
  eyebrow: string;
  title: RichText;
  intro: string;
  networkTitle: string;
  items: Partner[];
  testimonialsTitle: string;
  /** Vazio = o bloco de depoimentos não aparece. Só depoimentos autorizados. */
  testimonials: Testimonial[];
} = {
  eyebrow: "Parceiros e depoimentos",
  title: ["Conexões que fortalecem ", { strong: "nossos projetos." }],
  intro:
    "Trabalhamos com uma rede de especialistas e parceiros para desenvolver soluções personalizadas.",
  networkTitle: "Rede de parceiros",
  items: [
    { org: "Alga Earth" },
    { org: "As Negas de Zinguidum" },
    { name: "Andrea Greca", org: "Berfim" },
    { name: "Amanda Brasília" },
    { name: "Beatriz Santa Rita", org: "Diversos Brasileiros" },
    { name: "Cassiane Albuquerque", org: "Canal_a" },
    { name: "Tici Weber", org: "Pesquisa de Consumo" },
  ],
  testimonialsTitle: "O que dizem os clientes",
  testimonials: [],
};

/** Contato. */
export const contact = {
  eyebrow: "Contato",
  title: ["Conte seu ", { strong: "desafio." }] satisfies RichText,
  intro:
    "Desenvolvemos projetos de pesquisa, consultoria e inclusão conectados às necessidades do seu negócio. Preencha o formulário ou fale direto com a gente.",
  whatsappLabel: "Conversar pelo WhatsApp",
  emailLabel: "Enviar um e-mail",
  formTitle: "Solicite uma proposta",
  formIntro: "Respondemos pelo canal que você preferir.",
  /** Opções do campo "Como podemos ajudar?" — validadas na server action. */
  topics: [
    "Pesquisa",
    "Estratégia",
    "Inclusão",
    "Embalagens",
    "Palestras e capacitações",
    "Outro assunto",
  ],
  submit: "Enviar e solicitar proposta",
} as const;
