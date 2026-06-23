# Handoff: Moradia Digna — Landing page + Diagnóstico de moradia

## Overview
"Moradia Digna" é uma landing page de página única para um **projeto escolar** cujo objetivo é
conscientizar sobre moradias precárias/insalubres no Brasil e propor uma atuação comunitária.

A experiência tem **3 telas (views)** numa mesma SPA:
1. **Home (landing)** — hero, problema, solução, etapas, impacto, contato.
2. **Formulário (diagnóstico)** — questionário sobre a moradia do usuário (~35 perguntas).
3. **Resultado** — classifica a moradia em **verde / amarelo / vermelho** com pontuação 0–100,
   barra-medidor animada e lista de pontos de atenção prioritários.

⚠️ **Importante (conteúdo):** todos os dados, estatísticas, depoimentos e contatos são **ilustrativos/fictícios**,
criados apenas para fins do projeto escolar. Não são fontes oficiais. Mantenha as marcações `[EXEMPLO]`
e os avisos de rodapé ao recriar.

## About the Design Files
O arquivo deste pacote (`Moradia Digna.dc.html`) é uma **referência de design feita em HTML** — um protótipo
que demonstra a aparência e o comportamento pretendidos, **não código de produção para copiar diretamente**.
A tarefa é **recriar este design no ambiente do codebase de destino** (React, Vue, Svelte, etc.) usando seus
padrões e bibliotecas já estabelecidos. Se ainda não houver ambiente, escolha o framework mais adequado
(ex.: React + Vite) e implemente lá.

> Nota técnica: o `.dc.html` foi escrito num runtime de componentes ("DCLogic") com estilos inline. Ignore o
> runtime — interessa o **markup, estilos, lógica de cálculo e fluxo**, todos descritos abaixo de forma autossuficiente.

## Fidelity
**Alta fidelidade (hi-fi).** Cores, tipografia, espaçamentos, estados e interações são finais. Recrie a UI
fielmente usando as bibliotecas/design system do codebase. As animações (scroll reveal, count-up, medidor)
fazem parte da intenção.

---

## Design Tokens

### Cores
| Token | Hex | Uso |
|---|---|---|
| `bg` | `#FAF7F2` | Fundo principal (creme quente) |
| `bg-2` | `#F2ECE2` | Fundo de seção alternada / cartões neutros |
| `ink` | `#241F1A` | Texto/títulos escuros; fundo das seções escuras |
| `ink-1` | `#1C1814` | Fundo do footer (mais escuro) |
| `ink-soft` | `#2A2520` / `#3A342C` | Texto de corpo |
| `muted` | `#5C544A` / `#6B6356` | Texto secundário |
| `terracotta` | `#C0633D` | Cor primária (marca, CTAs, acentos) |
| `terracotta-deep` | `#9E4E2E` | Hover do primário / kickers |
| `terracotta-hover` | `#D27049` | Hover de botões claros sobre escuro |
| `green` | `#2F6B47` / `#2F5E44` | Esperança / nível "digna" |
| `line` | `#E4DBCD` / `#ECE3D4` / `#E8DFD0` | Bordas e divisórias |
| `peach` (sobre escuro) | `#E8A07A` | Acentos sobre fundo `ink` |

#### Cores dos níveis do resultado
| Nível | `color` (texto/borda) | `soft` (fundo do painel) |
|---|---|---|
| Verde — "Moradia digna" (score ≥ 70) | `#2F6B47` | `#E6F0E9` |
| Amarelo — "Atenção" (40–69) | `#9C6B0E` | `#FBF0D6` |
| Vermelho — "Moradia precária" (< 40) | `#A8362B` | `#F7E3DF` |
| Gradiente do medidor | `linear-gradient(90deg,#A8362B 0%,#D69A2B 50%,#2F8A57 100%)` | |

### Tipografia (Google Fonts)
- **Display / títulos:** `Newsreader` (serif), pesos 400/500/600, com itálico. Usada em h1/h2/h3 e números grandes.
- **Corpo / UI:** `Public Sans` (sans), pesos 400/500/600/700.
- **Rótulos / mono / `[EXEMPLO]`:** `Spline Sans Mono`, pesos 400/500. Geralmente uppercase, `letter-spacing` ~0.12–0.16em.

Escala (fluida com `clamp`):
- h1 hero: `clamp(40px,6.5vw,72px)`, weight 500, line-height 1.04, letter-spacing -0.02em
- h2 seção: `clamp(32px,4.6vw,52px)`, weight 500
- h3 cartão: 22–27px, weight 600 (Newsreader)
- corpo: 15–20px (`clamp(16px,1.8vw,18.5px)` em parágrafos de seção)
- kicker mono: 12–12.5px uppercase

### Raios, sombras, espaçamento
- Border-radius: pills `999px`; botões `10–12px`; cartões `16–18px`; painéis grandes `20px`; ícone-chip `8–14px`.
- Sombra de cartão: `0 1px 3px rgba(60,40,20,0.04)`.
- Sombra de CTA primário: `0 10px 28px -12px rgba(192,99,61,0.8)`.
- Sombra de imagem hero: `0 30px 60px -30px rgba(60,40,20,0.35)`.
- Container central: `max-width:1180px` (landing), `780px` (formulário), `720px` (resultado); padding lateral `24px`.
- Padding vertical de seção: `clamp(64px,8vw,104px)`.

---

## Screens / Views

### 1) Home (landing)
Header sticky (blur, `rgba(250,247,242,0.82)`, borda inferior `#E8DFD0`) com:
- Logo: chip terracota 34px com ícone "casa" + wordmark "Moradia Digna" (Public Sans 700, 18px).
- Nav: links âncora "O problema / Solução / Etapas / Impacto" (hover: `background:#F0E8DB`).
- CTA "Fazer diagnóstico" (botão `#2A2520`, hover `#C0633D`) → navega para a view **form**.

Seções (em ordem):
1. **Hero** — fundo `radial-gradient(120% 80% at 85% 0%, #F4ECDF 0%, #FAF7F2 55%)`. Grid 2 colunas
   (`repeat(auto-fit,minmax(320px,1fr))`). Esquerda: badge mono "PROJETO ESCOLAR · 2026", h1
   "Moradia digna não é privilégio. *É direito de todos.*" (a 2ª frase em itálico terracota), parágrafo,
   2 CTAs ("Entenda a causa" → âncora #problema; "Nossa proposta" → #solucao). Direita: placeholder de
   imagem listrado (aspect 4/5, `repeating-linear-gradient(45deg,#EDE4D6 13px,#F3ECE0 26px)`) com rótulo
   mono "foto · comunidade atendida", e cartão escuro sobreposto com a estatística **5,8 milhões** (count-up).
2. **Faixa de aviso** — `#F4ECDF`, borda `#E8DCC9`: avisa que os dados são ilustrativos `[EXEMPLO]`.
3. **O Problema** (fundo escuro `#241F1A`, texto `#F3ECE0`) — kicker "01 — O problema", h2, parágrafo, e
   3 cartões (`#2F2922`, borda `#3D362D`) com estatísticas count-up: **33%**, **5,8 mi**, **25%** (cada com `[EXEMPLO]`).
   Depois um depoimento (blockquote itálico Newsreader, borda-esquerda terracota) marcado `[EXEMPLO]`.
4. **Nossa Solução** — kicker "02", h2, grid de 4 cartões brancos (ícone-chip + h3 + texto):
   "Mutirões de reforma", "Parcerias locais", "Educação construtiva", "Foco em saúde".
   Ícones alternam terracota (`#F4E4D8`/`#9E4E2E`) e verde (`#E3EFE7`/`#2F5E44`).
5. **Como Funciona / Etapas** (fundo `#F2ECE2`) — kicker "03", h2, lista `<ol>` de 4 passos numerados
   (número Newsreader `#D8CBB8`, ícone-chip branco): Mapeamento, Diagnóstico, Mutirão, Acompanhamento.
6. **Impacto esperado** — kicker "04" (verde), h2, grid de 4 cartões com metas count-up:
   **120** casas (cartão verde com gradiente), **480** pessoas, **8** bairros, **30%** menos problemas
   respiratórios. Todos rotulados "meta · estimativa".
7. **Contato / CTA** (fundo escuro) — grid 2 colunas. Esquerda: kicker "05 — Quer saber mais?", h2,
   parágrafo, e-mail link `contato@moradiadigna.exemplo`. Direita: cartão "Avalie sua moradia em 2 minutos"
   com legenda de cores (verde/amarelo/vermelho) e botão **"Iniciar diagnóstico"** → view **form**.
8. **Footer** (`#1C1814`) — logo + nav de rodapé + **aviso completo** de que dados/contatos são ilustrativos.

### 2) Formulário (view "form")
- Barra superior sticky: botão "← Voltar ao início" (→ home) e selo "Diagnóstico da moradia".
- Container `max-width:780px`. Título Newsreader "Conte como é a sua moradia", subtítulo, e faixa de aviso `[EXEMPLO]`.
- **10 seções em cartões brancos**, cada uma com kicker numerado (01–10) + h2 Newsreader. Perguntas usam:
  - **Radios em pills:** `<label>` pill (`padding:9px 15px; border:1px solid #E4DBCD; border-radius:999px; background:#FAF7F2`) com `<input type="radio">` (`accent-color:#C0633D`).
  - **Inputs numéricos:** caixa `border:1px solid #E4DBCD; border-radius:10px; background:#FAF7F2`.
  - Use `<fieldset>`/`<legend>` por pergunta para acessibilidade.
- Botão final **"Ver o nível da minha moradia"** (`type=submit`, terracota) → calcula e vai para view **result**.

Campos do formulário (atributo `name` → valores possíveis). **Esses `name`/valores alimentam a fórmula de pontuação — preserve-os.**

| Seção | `name` | valores |
|---|---|---|
| 01 A residência | `tipo` | casa, apto, outro |
| | `propriedade` | propria, alugada, cedida, ocupacao |
| | `comodos`, `quartos`, `pessoas` | número |
| | `banheiros` | nenhum, 1, 2, 3mais |
| 02 Saneamento | `agua` | sim, nao |
| | `esgoto` | rede, fossa, ceu |
| | `lixo` | sim, nao |
| | `rua` | pav, nao_pav |
| 03 Localização | `zona` | urbana, rural |
| | `escola`, `saude`, `transporte` | sim, nao |
| 04 Trabalho e renda | `trabalham`, `carteira` | número |
| | `beneficio` | bolsa, bpc, outro, nenhum |
| | `renda` | ate1, 1a2, 2a5, mais5 |
| 05 Bens | `geladeira`, `lavar`, `internet`, `computador`, `automovel` | sim, nao |
| | `deixou` | sim, nao |
| 06 Segurança alimentar | `faltou_comida` | nunca, asvezes, freq |
| | `reduziu_refeicoes` | sim, nao |
| 07 Educação | `escolaridade` | nao_estudou, fund_inc, fund_comp, medio, superior |
| | `criancas_fora` | sim, nao |
| 08 Saúde | `deficiencia` | sim, nao |
| | `atendimento` | sempre, asvezes, raro, nunca |
| 09 Condições | `paredes` | alvenaria, madeira, reaproveitado, outro |
| | `mofo` | sim, nao |
| 10 Segurança | `seguranca` | sempre, maioria, raro, nunca |
| | `interrupcoes` | nunca, raro, freq, muito |

### 3) Resultado (view "result")
- Barra superior sticky (igual à do formulário, selo "Resultado").
- Container `max-width:720px`. Kicker "Resultado do diagnóstico", h1 "O nível da sua moradia".
- **Painel do nível:** fundo `soft` + borda `color` (cores do nível). Mostra "Nível verde/amarelo/vermelho"
  (mono), `label` grande em Newsreader na cor do nível, **score animado /100** (count-up), e a `message`.
- **Medidor:** barra `height:14px` com gradiente vermelho→amarelo→verde; marcador circular branco (26px,
  borda `#241F1A`) que **desliza** até `left: score%` (transição `left .9s`). Rótulos "Precária / Atenção / Digna".
- **Pontos de atenção:** lista de até 6 itens (`issues`), cada um cartão branco com ícone de alerta
  (`#F8E2DE`/`#A8362B`).
- Faixa explicativa + botões "Refazer diagnóstico" (→ form) e "Voltar ao início" (→ home).
- Nota mono de rodapé: resultado ilustrativo `[EXEMPLO]`.

---

## Lógica de Pontuação (recriar fielmente)
Começa em **100** e subtrai penalidades; `score = clamp(0, 100 - somaPenalidades, 100)`.
Quando a penalidade tem rótulo, ele entra na lista de "pontos de atenção" (mostrar até 6).

Penalidades (valor → condição [→ rótulo]):
- `agua=nao` → 14 · "Sem água encanada"
- `esgoto=ceu` → 16 · "Esgoto a céu aberto"; `esgoto=fossa` → 6
- `lixo=nao` → 10 · "Sem coleta de lixo regular"
- `banheiros=nenhum` → 16 · "Sem banheiro na residência"; `banheiros=1` → 2
- `rua=nao_pav` → 3
- `mofo=sim` → 18 · "Infiltrações, goteiras ou mofo"
- `paredes=reaproveitado` → 16 · "Paredes de material reaproveitado"; `=outro` → 10 · "Paredes de material precário"; `=madeira` → 8
- `propriedade=ocupacao` → 8 · "Ocupação irregular do imóvel"
- `interrupcoes=muito` → 8 · "Serviços básicos muito instáveis"; `=freq` → 5; `=raro` → 2
- `transporte=nao` → 3
- `escola=nao` → 3
- `saude=nao` → 4 · "Unidade de saúde distante"
- `renda=ate1` → 10 · "Renda de até 1 salário mínimo"; `=1a2` → 5; `=2a5` → 1
- `faltou_comida=freq` → 12 · "Insegurança alimentar frequente"; `=asvezes` → 6 · "Já faltou comida por falta de dinheiro"
- `reduziu_refeicoes=sim` → 6
- `criancas_fora=sim` → 6 · "Crianças/adolescentes fora da escola"
- `atendimento=nunca` → 6 · "Sem acesso a atendimento médico"; `=raro` → 4; `=asvezes` → 2
- `deixou=sim` → 5
- `seguranca=nunca` → 6 · "Sensação de insegurança na região"; `=raro` → 4; `=maioria` → 1
- `geladeira=nao` → 4 · "Sem geladeira"
- `internet=nao` → 2
- `computador=nao` → 1
- **Superlotação:** se `quartos=0` e `pessoas>0` → 6 · "Sem cômodo específico para dormir";
  senão se `pessoas/quartos > 3` → 8 · "Superlotação (mais de 3 por dormitório)";
  senão se `pessoas/quartos > 2` → 4

Classificação final:
- `score ≥ 70` → **verde**, "Moradia digna"
- `40 ≤ score < 70` → **amarelo**, "Atenção"
- `score < 40` → **vermelho**, "Moradia precária"
(Mensagens por nível estão no arquivo de design.)

---

## Interactions & Behavior
- **Navegação entre views** por estado (`view: 'home' | 'form' | 'result'`); ao trocar, dar `scrollTo(0,0)`.
- **Submit do formulário:** `preventDefault`, ler `FormData`, calcular resultado, ir para "result".
- **Scroll reveal:** elementos `[data-reveal]` começam `opacity:0; transform:translateY(20–24px)` e animam para
  `opacity:1; transform:none` (transição ~0.7s `cubic-bezier(.2,.7,.2,1)`) ao entrarem na viewport
  (IntersectionObserver, threshold ~0.12). Suportar `data-reveal-delay` (stagger em ms).
- **Count-up:** números com `[data-count]` (e `data-decimals`) animam de 0 até o alvo (~1.5s, ease-out cúbico)
  ao entrarem na viewport (formato pt-BR; decimal com vírgula).
- **Medidor do resultado:** marcador desliza até `score%` (`transition: left .9s`); score conta de 0→score.
- **Acessibilidade:** respeitar `prefers-reduced-motion` (mostrar tudo sem animar); foco visível
  (`outline:2px solid #C0633D`); `<fieldset>/<legend>`; ícones decorativos com `aria-hidden`.
- **Fallback de robustez:** garantir que o conteúdo nunca fique preso invisível caso `requestAnimationFrame`
  não dispare (ambiente em background) — forçar estado final visível por timer. (No React idiomático,
  prefira dirigir o reveal por estado/CSS em vez de mutar `style` diretamente, evitando que re-renders
  resetem a opacidade.)
- **Responsivo:** layout fluido via `clamp()` + grids `repeat(auto-fit, minmax(...,1fr))` + `flex-wrap`.

## State Management
- `view`: 'home' | 'form' | 'result'.
- `result`: objeto `{ score, zone, label, color, soft, message, issues[] }` calculado no submit.
- Sem fetch de dados — tudo client-side.

## Assets
- **Fontes:** Google Fonts — Newsreader, Public Sans, Spline Sans Mono.
- **Ícones:** estilo Lucide (linha, stroke 1.6–1.9), inline como SVG. Substitua pela biblioteca de ícones do
  codebase (ex.: `lucide-react`): casa, users, hammer/wrench, graduation-cap, droplet, map-pin, clipboard-check,
  shield-check, mail, alert-triangle, arrow-right, info, arrow-left, external-link.
- **Imagem:** o hero usa um **placeholder listrado** com rótulo "foto · comunidade atendida" — trocar por foto real.

## Files
- `Moradia Digna.dc.html` — protótipo de referência (markup + estilos inline + lógica de cálculo/animação).
  Fonte da verdade para textos exatos, cores e a fórmula de pontuação.
