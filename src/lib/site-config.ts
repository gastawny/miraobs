import { type RichText, toPlainText } from "@/lib/rich-text";

export type SectionTheme = "light" | "mist" | "purple";

export interface SectionDef {
  id: string;
  label: string;
  theme: SectionTheme;
  inNav: boolean;
}

/**
 * Foto em `public/images/` (WebP otimizado). `alt` descritivo é obrigatório;
 * `focus` é o `object-position` do recorte (ex.: "50% 30%" mantém rostos).
 */
export interface ImageAsset {
  src: string;
  alt: string;
  focus?: string;
}

/** Link externo (eventos, parceiros). */
export interface ExternalHref {
  label: string;
  href: string;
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
  { id: "topo", label: "Início", theme: "purple", inNav: false },
  { id: "clientes", label: "Clientes", theme: "light", inNav: false },
  { id: "quem-somos", label: "Quem somos", theme: "light", inNav: false },
  { id: "solucoes", label: "Soluções", theme: "mist", inNav: true },
  { id: "embalagens", label: "Embalagens", theme: "light", inNav: true },
  { id: "quando", label: "Quando nos chamar", theme: "mist", inNav: false },
  { id: "cases", label: "Cases", theme: "light", inNav: true },
  { id: "experiencia", label: "Experiência", theme: "mist", inNav: true },
  { id: "metodo", label: "Metodologia", theme: "light", inNav: true },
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

/** Hero (banner full-bleed). */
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
  image: {
    src: "/images/hero/hero-olho.webp",
    alt: "Close de um olho castanho em foco, atento ao que observa",
    width: 1800,
    height: 2400,
  },
  /**
   * Centro da pupila NA IMAGEM (fração 0–1). Medido no canal vermelho: é a
   * zona escura e lisa sob o reflexo da janela na córnea (à direita dela já
   * aparecem as fibras da íris).
   */
  pupil: { x: 0.624, y: 0.379 },
  /**
   * Onde a pupila fica no quadro da foto (fração 0–1) e a escala mínima
   * (`zoom` × largura do quadro): a foto é escalada/deslocada para isso (é o
   * enquadramento do olho). Mobile (< lg): o quadro é uma faixa no topo do
   * hero, com o olho ampliado; desktop: o hero inteiro.
   */
  targets: {
    mobile: { x: 0.5, y: 0.5, zoom: 2.2 },
    desktop: { x: 0.68, y: 0.46, zoom: 1 },
  },
} as const;

/** Faixa de clientes (logos em `public/images/clientes/`). */
export const clients: {
  title: string;
  items: { name: string; logo: string }[];
} = {
  title: "Marcas que confiam no nosso trabalho",
  items: [
    { name: "Lubrizol", logo: "/images/clientes/lubrizol.png" },
    { name: "Beyoung", logo: "/images/clientes/beyoung.png" },
    { name: "Caltim Fertilizantes", logo: "/images/clientes/caltim.png" },
    { name: "Ipsos", logo: "/images/clientes/ipsos.png" },
    { name: "Sebrae", logo: "/images/clientes/sebrae.png" },
    { name: "Alga", logo: "/images/clientes/alga.png" },
    { name: "Proprelette", logo: "/images/clientes/proprelette.png" },
    { name: "Nexa", logo: "/images/clientes/nexa.png" },
    { name: "Sweety & Co", logo: "/images/clientes/sweety-co.png" },
    { name: "Greenpower", logo: "/images/clientes/greenpower.jpeg" },
    {
      name: "ABC — Associação Brasileira de Cosmetologia",
      logo: "/images/clientes/abc.png",
    },
    { name: "Liga Badu", logo: "/images/clientes/liga-badu.png" },
    {
      name: "Prefeitura Municipal de Rebouças",
      logo: "/images/clientes/prefeitura-reboucas.png",
    },
  ],
};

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
    /** Frase de apoio abaixo da lista (opcional). */
    note?: string;
    image: ImageAsset;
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
      note: "Também realizamos pesquisas e testes com públicos específicos, como pessoas com deficiência, pessoas com mobilidade reduzida e pessoas com 50 anos ou mais. Os perfis são definidos conforme o objetivo de cada estudo.",
      image: {
        src: "/images/servicos/pesquisa.webp",
        alt: "Pesquisadora conduz uma entrevista com uma jovem sentada no sofá",
        focus: "35% 50%",
      },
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
      image: {
        src: "/images/servicos/estrategia.webp",
        alt: "Equipe diversa, com uma pessoa em cadeira de rodas, discute ideias em volta de uma mesa de trabalho",
        focus: "42% 55%",
      },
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
      image: {
        src: "/images/servicos/inclusao.webp",
        alt: "Pessoa com prótese de mão digita em um notebook",
        focus: "70% 55%",
      },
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
  image: ImageAsset;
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
  image: {
    src: "/images/embalagem-inclusiva.webp",
    alt: "Frasco, pote e pincéis de maquiagem com relevos táteis e formatos que facilitam a pega",
  },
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
    "Exemplos de situações em que a pesquisa, a estratégia e a inclusão fazem diferença na decisão.",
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
  /** Imagem ilustrativa do case. */
  image: ImageAsset;
  /** Contexto e questão de negócio que motivou o projeto. */
  challenge?: string;
  /** Metodologias, consultoria, atividades e responsabilidades da MIRA. */
  role?: string;
  /** Conhecimento produzido, recomendações e aplicações estratégicas. */
  contribution?: string;
  /** Link de saída (ex.: e-book). O botão só aparece se existir. */
  link?: ExternalHref;
}

/** Cases (visualizador). */
export const cases: {
  eyebrow: string;
  title: RichText;
  intro?: string;
  items: CaseStudy[];
} = {
  eyebrow: "A MIRA na prática",
  title: [
    "Conheça alguns desafios que ",
    { strong: "transformamos em projetos." },
  ],
  items: [
    {
      tag: "Estratégia | Consultoria",
      title:
        "Apoiar uma marca de cosméticos na criação de uma linha para pele madura",
      summary:
        "Consultoria estratégica com abordagem 360°, integrando pesquisa com consumidoras, direcionamentos para testes de produto, interlocução com agência de branding, análise de embalagens e comunicação inclusiva.",
      image: {
        src: "/images/cases/case-01.webp",
        alt: "Mulher de cabelos brancos segura um pincel de maquiagem diante do espelho",
        focus: "55% 50%",
      },
    },
    {
      tag: "Pesquisa quantitativa",
      title: "Avaliar a aceitação de um novo produto no mercado",
      summary:
        "Pesquisa quantitativa presencial no setor de higiene para hotelaria, investigando a percepção de consumidores sobre uma inovação antes de seu lançamento e apoiando decisões de posicionamento.",
      image: {
        src: "/images/cases/case-02.webp",
        alt: "Pesquisadora da MIRA_obs, com camiseta e crachá da marca, aplica um questionário no tablet",
        focus: "50% 38%",
      },
    },
    {
      tag: "Inclusão | Capacitação",
      title: "Temas de diversidade e inclusão como estratégia de negócio",
      summary:
        "Desenvolvimento de palestras corporativas personalizadas sobre inclusão e acessibilidade, Outubro Rosa e a jornada das mulheres no mercado de trabalho.",
      image: {
        src: "/images/cases/case-03.webp",
        alt: "Jéssica Cosa apresenta a palestra “Acessibilidade & Inclusão como estratégia de negócio”",
        focus: "50% 45%",
      },
    },
    {
      tag: "Inclusão | Embalagens",
      title: "Design universal e acessibilidade nas embalagens brasileiras",
      summary:
        "Contribuição técnica para a criação de um e-book da ABRE (Associação Brasileira de Embalagem), dedicado à inclusão e à acessibilidade no desenvolvimento de embalagens.",
      image: {
        src: "/images/cases/case-04.webp",
        alt: "Capa do e-book “Design Universal nas Embalagens”, lançado pelos comitês da ABRE",
        focus: "50% 50%",
      },
      link: {
        label: "Acesse o e-book da ABRE",
        href: "https://www.abre.org.br/design-universal-nas-embalagens/",
      },
    },
    {
      tag: "Pesquisa qualitativa",
      title:
        "Investigar a relação de mulheres acima de 45 anos com o mercado da moda",
      summary:
        "Pesquisa qualitativa sobre hábitos de consumo, representatividade e expectativas desse público em relação às marcas e à comunicação do setor de moda brasileiro.",
      image: {
        src: "/images/cases/case-05.webp",
        alt: "Duas mulheres maduras conversam sentadas enquanto uma delas segura o celular",
        focus: "50% 22%",
      },
    },
    {
      tag: "Pesquisa de satisfação | NPS",
      title: "Avaliar a satisfação de clientes no setor do agronegócio",
      summary:
        "Pesquisa de satisfação e NPS para uma empresa de fertilizantes, investigando a experiência de clientes e revendedores e identificando oportunidades de melhoria no relacionamento comercial.",
      image: {
        src: "/images/cases/case-06.webp",
        alt: "Card com o texto “Confiança e credibilidade” sobre o NPS no campo, com uma plantação ao fundo",
        focus: "50% 52%",
      },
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
  portrait: ImageAsset;
  highlightsTitle: string;
  highlights: { title: string; description: string }[];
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
  portrait: {
    src: "/images/retrato-jessica.webp",
    alt: "Retrato de Jéssica Cosa, fundadora da MIRA_obs, sentada à mesa de trabalho",
    focus: "55% 30%",
  },
  highlightsTitle: "Destaques da trajetória",
  highlights: [
    {
      title: "Formação em Pesquisa Inclusiva",
      description:
        "Criou a primeira formação em Pesquisa Inclusiva do mercado brasileiro em parceria com a ABEP (Associação Brasileira das Empresas de Pesquisa).",
    },
    {
      title: "Pesquisadora na UFPR",
      description:
        "É pesquisadora voluntária no Laboratório de Neurociência do Consumo da UFPR, SINAPSENSE, onde investiga o comportamento de consumo de diferentes grupos da população brasileira.",
    },
    {
      title: "Comunidade de Pesquisa Online",
      description:
        "Desenvolveu com a Ipsos e o Grupo Boticário a primeira comunidade online de pesquisa com grupos minorizados do varejo brasileiro.",
    },
    {
      title: "Inovação inclusiva premiada",
      description:
        "Atuou no desenvolvimento de pincéis acessíveis e acessórios inclusivos de beleza, projetos reconhecidos em premiações nacionais e internacionais de design e comunicação.",
    },
  ],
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

/** Evento da agenda (card do carrossel em "A MIRA em movimento"). */
export interface EventItem {
  name: string;
  description: string;
  /** Rótulo curto do tipo de participação. */
  kind: string;
  year?: string;
  links?: ExternalHref[];
  image: ImageAsset;
  /** Foto de detalhe sobreposta à principal: círculo ou faixa (recorte largo). */
  inset?: { image: ImageAsset; shape: "circle" | "strip" };
}

/** A MIRA em movimento (agenda). */
export const events: {
  eyebrow: string;
  title: RichText;
  intro: string;
  items: EventItem[];
} = {
  eyebrow: "A MIRA em movimento",
  title: [
    "Conhecimento que circula. ",
    { strong: "Experiências que fortalecem." },
  ],
  intro:
    "Participamos de eventos, debates e iniciativas que conectam pesquisa, mercado, inovação e inclusão.",
  items: [
    {
      name: "Emballa Mundi",
      description:
        "Mediação de painel sobre acessibilidade e inclusão nas embalagens.",
      kind: "Painel",
      links: [
        {
          label: "Site oficial do evento",
          href: "https://www.emballamundi.com.br/",
        },
      ],
      image: {
        src: "/images/eventos/emballa-mundi.webp",
        alt: "Painel sobre consumidores, acessibilidade e inclusão no palco do Emballa Mundi",
        focus: "42% 50%",
      },
    },
    {
      name: "Prêmio ABRE 2026",
      description:
        "Participação de Jéssica Cosa como jurada e na entrega de troféu durante a cerimônia de premiação.",
      kind: "Júri",
      links: [
        { label: "Site do prêmio", href: "https://www.premioabre.org.br/" },
        {
          label: "Galeria de vencedores de 2026",
          href: "https://www.abre.org.br/galeria_inovacao/premio_abre_vencedores_2026_galeria.php",
        },
      ],
      image: {
        src: "/images/eventos/premio-abre.webp",
        alt: "Jéssica Cosa e outros participantes seguram troféus na cerimônia do Prêmio ABRE 2026",
        focus: "50% 45%",
      },
      inset: {
        shape: "circle",
        image: {
          src: "/images/eventos/premio-abre-jurados.webp",
          alt: "Jurados avaliam embalagens em volta de uma mesa",
          focus: "45% 50%",
        },
      },
    },
    {
      name: "Empapel",
      description:
        "Palestra sobre acessibilidade e o potencial do papel nas embalagens e participação no episódio 11 do podcast Embalagem Consciente, “Muito além do Braille”.",
      kind: "Palestra · Podcast",
      links: [
        { label: "Episódio no YouTube", href: "https://lnkd.in/dHizJinE" },
        { label: "Episódio no Spotify", href: "https://mla.bs/e62e25ebac" },
      ],
      image: {
        src: "/images/eventos/empapel-podcast.webp",
        alt: "Monitor da gravação do podcast Embalagem Consciente mostra Jéssica Cosa em diferentes câmeras",
        focus: "50% 40%",
      },
    },
    {
      name: "E-book UFPR · Publicidade, Consumo e Cultura Pop",
      description:
        "Coautoria do artigo “Os impactos da baixa representatividade de mulheres com mais de 45 anos em comunicações de moda”.",
      kind: "Publicação",
      links: [
        {
          label: "Consultar a publicação na UFPR",
          href: "https://sinapsense.ufpr.br/artigos/",
        },
      ],
      image: {
        src: "/images/eventos/ebook-ufpr-capa.webp",
        alt: "Capa do e-book “Publicidade, Consumo e Cultura Pop”",
        focus: "50% 40%",
      },
      inset: {
        shape: "strip",
        image: {
          src: "/images/eventos/ebook-ufpr-capitulo.webp",
          alt: "Abertura do capítulo 14, de Jéssica Aparecida Cosa e Letícia Salem Herrmann Lima",
        },
      },
    },
    {
      name: "Formação em Pesquisa Inclusiva · ABEP",
      description:
        "Curso exclusivo ministrado por Jéssica Cosa, integrante da grade anual de cursos da ABEP.",
      kind: "Curso",
      links: [
        {
          label: "Conhecer a formação",
          href: "https://abep.org/cursos-online-interna/?id=15",
        },
      ],
      image: {
        src: "/images/eventos/formacao-abep.webp",
        alt: "Divulgação da Formação em Pesquisa Inclusiva da ABEP, com a professora Jéssica Cosa",
        focus: "50% 50%",
      },
    },
    {
      name: "CHAVE Podcast · Uninter",
      description:
        "Participação no episódio “Inovação e Diversidade nas Organizações”.",
      kind: "Podcast",
      links: [
        {
          label: "Assistir ao episódio",
          href: "https://www.youtube.com/watch?v=xtkXATwYrN8&t=954s",
        },
      ],
      image: {
        src: "/images/eventos/chave-podcast.webp",
        alt: "Jéssica Cosa e convidadas na bancada do CHAVE Podcast, da Uninter",
        focus: "22% 50%",
      },
    },
    {
      // Fotos vindas da pasta do Drive; texto a confirmar com a MIRA.
      name: "Congresso Brasileiro de Cosmetologia",
      description:
        "Palestra no 37º Congresso Brasileiro de Cosmetologia sobre diversidade, representatividade e inclusão na beleza.",
      kind: "Palestra",
      image: {
        src: "/images/eventos/congresso-palestra.webp",
        alt: "Jéssica Cosa palestra no palco do 37º Congresso Brasileiro de Cosmetologia",
        focus: "60% 55%",
      },
      inset: {
        shape: "circle",
        image: {
          src: "/images/eventos/congresso-cosmetologia.webp",
          alt: "Plateia com fones de ouvido acompanha a palestra",
          focus: "64% 45%",
        },
      },
    },
  ],
};

/** Parceiro: o título é `name` (ou `org`, se não houver nome). */
export interface Partner {
  name?: string;
  org?: string;
  /** Site ou perfil. Com link, o nome vira link externo. */
  href?: string;
}

export interface Testimonial {
  /** Parágrafos do depoimento. */
  quote: string[];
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
  // Preencher `href` (site ou perfil) para o nome virar link.
  items: [
    { org: "As Negas do Ziriguidum" },
    { name: "Andréa Greca", org: "Berlim" },
    { name: "Amanda Brandão", org: "The Glass Room" },
    { name: "Beatriz Santa Rita", org: "Diverse" },
    { name: "Cassiano Albuquerque", org: "Cassi.ai" },
    { name: "Tizi Weber", org: "Pesquisa de consumo" },
    { name: "Janaina Bernardino", org: "Siloé Consultoria" },
    { name: "Luanny Faustino", org: "La Mira Coletiva" },
  ],
  testimonialsTitle: "O que dizem os clientes",
  testimonials: [
    {
      quote: [
        "Realizar a pesquisa de satisfação 2025 com o público do agro era um desafio importante para nós, principalmente porque sabemos que não é um público de fácil acesso e engajamento quando se trata de pesquisas.",
        "O trabalho conduzido pela MIRA OBS foi extremamente positivo do início ao fim. A Jéssica foi muito atenciosa e profissional durante todo o processo, sempre nos atualizando sobre o andamento das coletas e conduzindo cada etapa com muita organização e transparência.",
        "O resultado foi um relatório de pesquisa muito estratégico para a Caltim, trazendo insights relevantes que nos ajudam a tomar decisões mais assertivas e alinhadas às expectativas dos nossos clientes e canais.",
        "Sem dúvida, foi uma parceria que agregou valor real ao nosso negócio.",
      ],
      name: "Tamara Muniz",
      role: "Gerente de Marketing, Caltim Fertilizantes",
    },
    {
      quote: [
        "A Jéssica tem um olhar muito atento à diversidade.",
        "Fiquei deslumbrada ao ver uma profissional que não pertence a nenhuma classe minorizada ser tão amplamente engajada nessa causa.",
        "Seu papel como profissional impacta uma sociedade inteira, dando vez e voz àqueles que desejam ser ouvidos. Além disso, abre os olhos do mercado para o quanto essa necessidade é cada vez mais urgente.",
        "Seu trabalho é extremamente impactante. Ele não fala apenas por meio dos números, mas também pelo olhar daqueles que clamam por representatividade e acolhimento.",
      ],
      name: "Nayara Chalitta",
      role: "Coordenação do Congresso ABC",
    },
    {
      quote: [
        "Jéssica conseguiu, de forma atenta e profunda, entender as nuances não sinalizadas de forma explícita no projeto, e trouxe uma consultoria muito além do esperado. Ela captou a essência da marca, mas também a essência do projeto, e de forma muito assertiva, trouxe uma solução de inclusão e diversidade ideal para o que estávamos procurando.",
        "A cereja do bolo foi que a proposta não só atendia o propósito do projeto mas a Jéssica também analisa a realidade do budget da marca e trouxe propostas tangíveis para a nossa realidade, foi 10/10.",
      ],
      name: "Renata Mendes",
      role: "Gerente de Produtos, Beyoung",
    },
  ],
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
