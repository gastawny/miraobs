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
- `src/components/layout/` — `navbar` (sticky; barra horizontal a partir de
  `lg`, hambúrguer + drawer abaixo; links para seções da página rolam com o
  conteúdo centralizado — ver Convenções), `theme-menu` (seletor de tema no
  header), `footer` (colunas `/#id` + links legais), `section-wrapper` (prop
  `backdrop` para camadas full-bleed atrás do conteúdo; o container interno
  tem `data-section-content`), `legal-page`
- `src/components/sections/` — um arquivo por seção da home, na ordem: `hero`
  (banner full-bleed: foto do olho + véu roxo), `clientes`
  (marquee de logos com botão pausar), `quem-somos`, `solucoes` (colunas que
  expandem; troca automática), `embalagens`, `quando-nos-chamar`, `cases` (desktop: lista + detalhe ao lado; mobile: acordeão — o case abre logo abaixo do item e a página rola até ele se ficou acima da tela),
  `experiencia`, `metodo`, `movimento` (carrossel de eventos com scroll-snap: trilho que sangra até a borda direita, setas + indicador de rolagem; card = foto + detalhe sobreposto opcional `inset` círculo/faixa + links externos),
  `parceiros` (lista de parceiros + carrossel de depoimentos), `contato` (`"use client"` — form não-controlado via
  `useActionState` + server action; funciona sem JS)
- `src/components/ui/` — primitivos: `section-heading` (`Eyebrow`,
  `SectionTitle`, `SectionHeader`), `rich-text`, `button-link`,
  `external-link` (nova aba + aviso p/ leitor de tela + ↗), `triangle`,
  `photo` (`next/image` com `fill` num quadro), `logo`, `icons.tsx` (ícones
  SVG inline), `autoplay` (`useAutoplay` + `AutoplayControl`: troca
  automática de carrosséis/acordeões) e animação:
  `reveal` (`RevealItem`, `Stagger` + variants `fadeUp`, `slideRight`,
  `scaleIn`, `growX`, `clipUp`, `clipRight`), `count-up`, `scroll-words`
- `src/lib/` — `utils.ts` (`cn`), `rich-text.ts` (tipo `RichText` + texto
  puro), `site-config.ts` (fonte única de seções/nav/marca + conteúdo das
  seções), `theme.ts` (temas, script anti-flash; sem React — os hooks ficam
  em `theme-menu`)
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

Fotos ficam em `public/images/` como **WebP otimizado** com nome kebab-case
(converter com `sips` → `cwebp -q 80 -metadata none`, lado maior ≤ 1600 px;
≤ 2400 px no hero; HEIC precisa ser convertido). No config cada foto é um
`ImageAsset` (`src`, `alt` descritivo, `focus` = `object-position` do recorte)
e é renderizada por `<Photo>` — o quadro (classes) define forma/proporção.
Logos de clientes ficam em `public/images/clientes/` (caixa de tamanho fixo +
`object-contain`). Atenção: o macOS não diferencia maiúsculas no nome de
arquivo — renomear só a caixa (`Foo.png` → `foo.png`) com `--out` + `rm`
apaga o arquivo. Toda a copy fica em `site-config.ts`. Campos opcionais vazios lá (detalhes dos cases, link do
e-book, ano/links dos eventos, nome/org/link de parceiros, depoimentos) **não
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
- Navegação por âncora `#id`. A navbar intercepta cliques em links para seções
  da página (menu, CTAs, rodapé) e rola com o conteúdo da seção (sem o padding
  do container) centralizado abaixo do header; se não couber, o topo fica
  24 px abaixo do header. Atualiza o hash e põe o foco na seção (`tabindex=-1`
  temporário). Skip link e cliques com modificador seguem o nativo;
  `scroll-padding-top` é o fallback. `site-config.ts` é a fonte única das
  seções (ordem, tema, presença na navbar).
- Troca automática (Soluções, Cases, eventos, depoimentos): `useAutoplay` +
  `AutoplayControl` de `ui/autoplay.tsx`. 3 s (`AUTOPLAY_MS`; depoimentos 8 s),
  volta ao primeiro depois do último. Pausa com o mouse em cima, fora da faixa
  central da tela e com a aba oculta; para de vez em qualquer clique do
  usuário no componente (chamar `autoplay.stop()`) ou com foco de teclado
  dentro; desligada com "reduzir movimento". A troca automática não move foco
  nem rola a página (só o clique faz isso). Live regions ficam `aria-live="off"`
  enquanto roda. Blocos cuja altura variaria a cada troca reservam a altura do
  item mais longo (cópias invisíveis com `aria-hidden` + `inert` na mesma célula
  do grid).
- Combine classes condicionais com `cn()` de `@/lib/utils`.

## Animações (motion)

- Entrada por propagação de variants `hidden` → `visible`: o `SectionWrapper`
  (com `reveal`) dispara uma vez ao entrar na tela e escalona os descendentes
  `RevealItem`. Blocos sem `RevealItem` aparecem direto.
- Listas longas ou blocos altos usam `<Stagger>` (gatilho próprio), para não
  animarem fora da tela. Hero usa `Stagger trigger="mount"`.
- Assinaturas: hero com a foto que "entra em foco" (assenta de 1.08→1 sem
  opacidade, para não atrasar o LCP).
  A foto do hero não usa `object-cover`: é escalada/deslocada (container query
  units) para que `hero.pupil` (ponto na imagem) caia em `hero.targets`
  (ponto no quadro da foto, com `zoom`) — é o enquadramento do olho; trocar a
  foto exige medir a pupila de novo. Mobile (< lg): o quadro é uma faixa no
  topo (`min(42svh,400px)`) que se dissolve no roxo, com o texto abaixo;
  desktop: o hero inteiro, com véu lateral. `ScrollWords` em Quem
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
- Movimento automático contínuo (marquee) e troca automática de itens
  precisam de controle visível de pausa (WCAG 2.2.2): botão do marquee e
  `AutoplayControl`.
- Movimento respeita `prefers-reduced-motion`: CSS via media query +
  `MotionConfig reducedMotion="user"` (desliga transform/layout, mantém
  opacidade). Valores ligados a motion values (`style={{ ... }}`) não passam
  por essa proteção: checar `useReducedMotion()` (ex.: `CountUp`, barra de
  progresso). Sem loops infinitos decorativos (WCAG 2.2.2); a troca
  automática em loop só com `AutoplayControl`.
- Form de contato exige consentimento (LGPD) e linka `/privacidade`. Erros de
  validação são ligados aos campos por `aria-describedby`/`aria-invalid`, e o
  resultado do envio é anunciado por um `<output>` (role=status implícito).
- Manter contraste AA (evitar `text-mira-white/40` para texto).
- Imagens: `alt` descritivo no config e imagens com
  representatividade/diversidade. Links externos via `ExternalLink` (ou com o
  mesmo padrão: `target="_blank"`, `rel="noopener noreferrer"`, "(abre em nova
  aba)" em `sr-only`).

## Design tokens (globals.css)

- Roxo primário `mira-purple` (#503b7c), com `-dark` (#34264f) / `-light`
  (#8c76b8)
- Claros: `mira-white` (#fefefe), `mira-mist` (#f5f1fa, fundo alternado),
  `mira-lilac` (#d9cfea, acento), `mira-line` (divisórias; borda de input
  é `mira-purple-light`, 3:1 — WCAG 1.4.11),
  `mira-hatch` (fundo das fotos enquanto carregam)
- Texto em cinza escuro (não preto): `mira-ink` (#3a3740), `mira-muted`
  (#5a5563, secundário, AA), `mira-subtle`
- Sobre roxo: `mira-on-purple` (texto), `mira-purple-rule` (divisórias)
- `mira-scrim` (fundo atrás do drawer; igual em todos os temas)
- Utilitários: `animate-marquee`, `animate-autoplay-ring`
- **Temas** (`data-theme` no `<html>`: `light` | `dark` | `colorblind`): cada
  tema só redefine as variáveis `--color-mira-*` em `globals.css`, então
  componentes continuam usando os mesmos utilitários. Escolha salva em
  `localStorage` (`mira-theme`); sem escolha, segue `prefers-color-scheme`.
  O script `themeScript` no `<head>` aplica antes da pintura (`<html
  suppressHydrationWarning>`). No escuro, as superfícies claras escurecem e o
  roxo de destaque clareia (botões roxos viram lilás com texto escuro), mas
  `[data-section-theme="purple"]`, `[data-surface="purple"]` e
  `[data-surface="light"]` mantêm a paleta clara. Por isso: todo bloco roxo
  com texto claro leva `data-surface="purple"` (também deixa o foco branco), e
  a faixa de logos leva `data-surface="light"` (logos precisam de fundo
  claro). Daltonismo: azul-marinho + âmbar, contraste AAA e links de texto
  sublinhados. Variante `dark:` = tema escuro escolhido (ex.: a logo fica
  clara). Amostras de tema usam `data-theme` local no elemento.
