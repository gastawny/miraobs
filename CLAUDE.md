# miraobs — Observatório MIRA

Site institucional da MIRA_obs — pesquisa, estratégia e inclusão (Next.js App
Router). Visual claro com roxo e o triângulo da marca como motivo, PT-BR.
Referência de design: canvas "MIRA — Nova LP"
(https://claude.ai/artifact/NCKr5gkgF8AvJ4Bs1kqD3E). Padrões de engenharia
inspirados em `../portfolio-site`.

## Stack

- Next.js 16 (App Router) + React 19 (React Compiler on) + TypeScript
- Tailwind CSS v4 (design tokens em `src/app/globals.css`)
- Animações: `motion` (framer-motion v12) — apenas em componentes `"use client"`
- Lint/format: Biome (2 espaços) — `pnpm lint` / `pnpm format`
- Gerenciador: pnpm

## Estrutura

- `src/app/` — `layout.tsx` (fontes Josefin Sans/Quicksand + metadata + skip
  link + `Providers` + fallback `<noscript>` das animações), `page.tsx`
  (monta as seções; `<main id="conteudo" class="overflow-x-clip">`),
  `globals.css` (design system), `privacidade/` e `acessibilidade/` (páginas
  legais standalone via `LegalPage`)
- `src/components/providers.tsx` — `MotionConfig reducedMotion="user"` (respeita
  "reduzir movimento" do SO)
- `src/components/layout/` — `navbar` (sticky branca; hambúrguer + drawer no
  mobile), `footer` (colunas `/#id` + links legais), `section-wrapper`,
  `legal-page`
- `src/components/sections/` — um arquivo por seção da home, na ordem: `hero`,
  `clientes` (marquee com botão pausar), `quem-somos`, `solucoes` (colunas que
  expandem), `embalagens`, `quando-nos-chamar`, `cases` (visualizador),
  `experiencia`, `metodo`, `movimento`, `parceiros` (carrosséis de parceiros e
  depoimentos), `contato` (`"use client"` — form não-controlado via
  `useActionState` + server action; funciona sem JS)
- `src/components/ui/` — primitivos: `section-heading` (`Eyebrow`,
  `SectionTitle`, `SectionHeader`), `rich-text`, `button-link`, `triangle`,
  `placeholder-image`, `logo`, `icons.tsx` (ícones SVG inline) e animação:
  `reveal` (`RevealItem`, `Stagger` + variants `fadeUp`, `slideRight`,
  `scaleIn`, `growX`, `clipUp`, `clipRight`), `count-up`, `scroll-words`
- `src/lib/` — `utils.ts` (`cn`), `rich-text.ts` (tipo `RichText` + texto
  puro), `site-config.ts` (fonte única de seções/nav/marca + conteúdo das
  seções)
- `src/lib/actions/` — server actions (`"use server"`): `contato.ts` valida o
  form e delega o envio à camada de email
- `src/lib/email/` — camada de email agnóstica de provedor:
  - `types.ts` — contrato (`EmailProvider`, `EmailMessage`, `SendEmailResult`);
    não conhece nenhum provedor
  - `providers/` — adaptadores (`mailtrap.ts`, `console.ts`); só aqui pode
    aparecer o SDK de um provedor
  - `index.ts` — registro + `getEmailProvider()`/`sendEmail()`, resolvidos por
    `EMAIL_PROVIDER` (padrão `mailtrap`; `MAILTRAP_SANDBOX_ID`
    desvia para uma inbox de teste)
  - `templates/` — monta o `EmailMessage` de cada fluxo. `layout.ts` é a
    casca da marca (HTML de email: tabelas + estilos inline, paleta espelhando
    os tokens, botões, faixas) e embute a logo como anexo inline (`cid:`,
    `logo.ts`) — todo email feito com `emailLayout` precisa de
    `attachments: [logoAttachment]`

As imagens do design são **placeholders** hachurados (`PlaceholderImage`);
soltar os arquivos reais em `public/` e trocar por `<Image>`. Toda a copy fica
em `site-config.ts`. Campos opcionais vazios lá (detalhes dos cases, link do
e-book, ano dos eventos, nome/função de parceiros, depoimentos) **não
renderizam**: preencher no config faz o conteúdo aparecer.

## Convenções

- Arquivos `kebab-case.tsx`; componentes `PascalCase` com export nomeado.
- Toda seção da home usa `<SectionWrapper section={sectionsById.x}
  labelledBy>` (tema `light | mist | purple`, vindo do config): fundo chapado.
- Cores/fontes só via tokens Tailwind (`bg-mira-*`, `text-mira-*`,
  `font-display`, `font-sans`). Não usar hex direto em componentes.
- Headings: `font-display` (Josefin Sans), sentence case, peso 300 com o
  trecho de destaque em `<strong>` 700 (roxo por padrão) via `RichText`/
  `SectionTitle`. Não usar uppercase em títulos (só em eyebrows curtos).
- Navegação por âncora `#id` (scroll suave nativo). `site-config.ts` é a fonte
  única das seções (ordem, tema, presença na navbar).
- Combine classes condicionais com `cn()` de `@/lib/utils`.

## Animações (motion)

- Entrada por propagação de variants `hidden` → `visible`: o `SectionWrapper`
  (com `reveal`) dispara uma vez ao entrar na tela e escalona os descendentes
  `RevealItem`. Blocos sem `RevealItem` aparecem direto.
- Listas longas ou blocos altos usam `<Stagger>` (gatilho próprio), para não
  animarem fora da tela. Hero usa `Stagger trigger="mount"`.
- Assinaturas: hero "visor focando" (cantoneiras/mira), `ScrollWords` em Quem
  somos, círculos convergindo no Método, `CountUp` nos números, layout
  animation nas colunas de Soluções, `layoutId` no destaque dos Cases,
  `AnimatePresence` nos Cases/carrosséis/status do form, barra de progresso
  de leitura na navbar.
- Todo elemento que começa oculto (opacity 0/clip-path) precisa de
  `data-reveal` — o `<noscript>` do layout zera esses estados sem JS
  (`RevealItem` já aplica).
- Deslocamentos de entrada para fora da tela são cortados pelo
  `overflow-x-clip` do `<main>`; não usar `overflow-hidden` ali (quebra sticky).
- Easing padrão: `EASE_OUT` de `ui/reveal.tsx`. Hover/micro-interações simples
  ficam em CSS (`transition-*`), cobertas pelo reset de reduced-motion.

## Acessibilidade (WCAG 2.2 / ABNT NBR 17225)

- Skip link, foco visível global (`:focus-visible` em `globals.css`; branco
  dentro de `[data-section-theme="purple"]` e `[data-surface="purple"]`), HTML
  semântico, labels associados nos inputs, `aria-label` em controles só-ícone.
- Movimento automático contínuo (marquee) precisa de controle de pausa
  (WCAG 2.2.2).
- Movimento respeita `prefers-reduced-motion`: CSS via media query +
  `MotionConfig reducedMotion="user"` (desliga transform/layout, mantém
  opacidade). Valores ligados a motion values (`style={{ ... }}`) não passam
  por essa proteção: checar `useReducedMotion()` (ex.: `CountUp`, barra de
  progresso). Sem loops infinitos decorativos (WCAG 2.2.2).
- Form de contato exige consentimento (LGPD) e linka `/privacidade`. Erros de
  validação são ligados aos campos por `aria-describedby`/`aria-invalid`, e o
  resultado do envio é anunciado por um `<output>` (role=status implícito).
- Manter contraste AA (evitar `text-mira-white/40` para texto).
- Ao trocar placeholders por `<img>` reais: `alt` descritivo e imagens com
  representatividade/diversidade.

## Design tokens (globals.css)

- Roxo primário `mira-purple` (#503b7c), com `-dark` (#34264f) / `-light`
  (#8c76b8)
- Claros: `mira-white` (#fefefe), `mira-mist` (#f5f1fa, fundo alternado),
  `mira-lilac` (#d9cfea, acento/borda de input), `mira-line` (divisórias),
  `mira-hatch` (base do placeholder)
- Texto: `mira-ink` (#231f2b), `mira-muted` (secundário, AA), `mira-subtle`
- Sobre roxo: `mira-on-purple` (texto), `mira-purple-rule` (divisórias)
- Utilitários: `hatch`, `hatch-dark`, `animate-marquee`
