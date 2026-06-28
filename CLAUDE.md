# miraobs — Observatório MIRA

Site institucional do observatório MIRA (Next.js App Router). Visual
roxo/corporativo, PT-BR. Referência de design: `../image.png`. Padrões de
engenharia inspirados em `../portfolio-site`.

## Stack

- Next.js 16 (App Router) + React 19 (React Compiler on) + TypeScript
- Tailwind CSS v4 (design tokens em `src/app/globals.css`)
- Animações: `motion` (framer-motion v12) — apenas em componentes `"use client"`
- Lint/format: Biome (2 espaços) — `pnpm lint` / `pnpm format`
- Gerenciador: pnpm

## Estrutura

- `src/app/` — `layout.tsx` (fontes Montserrat/Inter + metadata + skip link +
  `Providers`), `page.tsx` (monta as seções; `<main id="conteudo">`),
  `globals.css` (design system), `privacidade/` e `acessibilidade/` (páginas
  legais standalone via `LegalPage`)
- `src/components/providers.tsx` — `MotionConfig reducedMotion="user"` (respeita
  "reduzir movimento" do SO)
- `src/components/layout/` — `navbar` (transparente sobre o hero, sólida ao
  rolar), `footer` (nav `/#id` + links legais), `section-wrapper`, `legal-page`
- `src/components/sections/` — um arquivo por seção da home, autocontido (traz o
  próprio `SectionWrapper`/`id`/tema): `hero`, `quem-somos`, `nos-fazemos`,
  `quando-nos-chamar`, `metodo`, `clientes`, `parceiros`, `quem-faz`,
  `contato` (`"use client"` — form controlado que envia via `mailto:`)
- `src/components/ui/` — `icons.tsx` (ícones SVG inline, export nomeado + `Icon`)
- `src/lib/` — `utils.ts` (`cn`), `site-config.ts` (fonte única de seções/nav/
  marca + conteúdo das seções)

As imagens do design são **placeholders** (formas/gradientes); soltar os arquivos
reais em `public/` e trocar pelos `<img>`. Toda a copy fica em `site-config.ts`.

## Convenções

- Arquivos `kebab-case.tsx`; componentes `PascalCase` com export nomeado.
- Toda seção da home usa `<SectionWrapper id theme>` (`theme`:
  `dark | light | purple`) — fundo chapado + scroll-reveal.
- Cores/fontes só via tokens Tailwind (`bg-mira-*`, `text-mira-*`,
  `font-display`, `font-sans`). Não usar hex direto em componentes.
- Headings: `font-display` (Montserrat), uppercase, com `tracking`.
- Navegação por âncora `#id` (scroll suave nativo). `site-config.ts` é a fonte
  única das seções (ordem, tema, presença na navbar).
- Combine classes condicionais com `cn()` de `@/lib/utils`.

## Acessibilidade (WCAG 2.2 / ABNT NBR 17225)

- Skip link, foco visível global (`:focus-visible` em `globals.css`), HTML
  semântico, labels associados nos inputs, `aria-label` em controles só-ícone.
- Movimento respeita `prefers-reduced-motion`: CSS via media query +
  `MotionConfig reducedMotion="user"`. Não animar transform sem essa proteção.
- Form de contato exige consentimento (LGPD) e linka `/privacidade`.
- Manter contraste AA (evitar `text-mira-white/40` para texto).
- Ao trocar placeholders por `<img>` reais: `alt` descritivo e imagens com
  representatividade/diversidade.

## Design tokens (globals.css)

- Roxo primário `mira-purple` (#6b4e9e), com `-dark` / `-light`
- `mira-black` (#0d0d0f), `mira-white`, `mira-gray`, `mira-ink` (texto sobre
  claro), `mira-muted` (texto secundário)
