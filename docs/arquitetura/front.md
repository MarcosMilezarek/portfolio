# Arquitetura do front

Só o que é de interface. Versões, pastas, rotas, tipos de conteúdo, export estático, publicação, metadados e regras gerais de acessibilidade estão em `comum.md`; aqui se cita a seção em vez de repetir.

Fontes visuais:
- O protótipo no Figma (arquivo `iEyITi2FsR3h4uPKCtOnjh`) é a referência de layout, medidas e estilo. Os tokens, os textos de O que vem em cada sistema (§5.5) e os textos dos diagramas (§9) estão fixados neste documento; onde o protótipo difere, vale este documento e os requisitos.
- Quatro áreas ficaram sem rodada no Figma depois dos ajustes: WhatsApp no menu, no Contato e no rodapé; Trajetória em dois grupos; O que vem em cada sistema sem a ferramenta de migração Python e com o item de deploy corrigido; seção Arquitetura do caso TeamUp. Nelas a fonte é `docs/requisitos.md` (texto na revisão 2) e o código segue o estilo dos frames vizinhos (mesmos tokens, mesma escala, mesmos componentes). Onde o protótipo ainda traz o texto antigo, vale o requisito.

## §1 Tema

Tokens em `src/app/globals.css`, ligados ao Tailwind por `@theme inline`. Os valores são os das tabelas abaixo, iguais às variáveis do protótipo no Figma.

Cores, por tom. As variáveis semânticas mudam de valor conforme a classe do bloco (`.tom-escuro` é o padrão em `:root`; `.tom-claro` as sobrescreve). Todo componente usa só as variáveis semânticas e herda o tom do bloco onde está.

| Variável | Escuro | Claro | Classe Tailwind |
|---|---|---|---|
| `--cor-fundo` | `--paleta-preto` (`#2D2D37`) | `--paleta-claro` (`#EDEDEA`) | `bg-fundo` |
| `--cor-superficie` | `--paleta-secundaria` (`#5D5F8C`) | `#E2E2DE` | `bg-superficie` |
| `--cor-linha` | `#454662` | `#C9C9C4` | `border-linha` |
| `--cor-linha-forte` | `#8384A5` | `#8E8E89` | `border-linha-forte` |
| `--cor-tinta` | `--paleta-branco` (`#F3F3EF`) | `--paleta-preto` (`#2D2D37`) | `text-tinta` |
| `--cor-tinta-esmaecida` | `#A8A9BE` | `--paleta-secundaria` (`#5D5F8C`) | `text-esmaecida` |
| `--cor-acento` | `--paleta-destaque` (`#BFFFA3`) | `--paleta-destaque` | `bg-acento` |
| `--cor-sobre-acento` | `--paleta-preto` | `--paleta-preto` | `text-sobre-acento` |
| `--cor-acento-texto` | `--cor-acento` | `#4C6641` (destaque 40% com preto) | `text-acento-texto` |
| `--cor-botao` | `--paleta-destaque` | `--paleta-preto` | `bg-botao` |
| `--cor-sobre-botao` | `--paleta-preto` | `--paleta-destaque` | `text-sobre-botao` |

Paleta em `:root`, igual nos dois tons e fonte dos valores acima (`--paleta-*`): `--paleta-preto` `#2D2D37`, `--paleta-branco` `#F3F3EF`, `--paleta-claro` `#EDEDEA`, `--paleta-secundaria` `#5D5F8C`, `--paleta-destaque` `#BFFFA3`. Os tokens semânticos apontam para elas por `var()`; os tons derivados (linha e linha-forte escuras, tinta esmaecida escura, destaque escurecido) são hex literais, sem `color-mix` nos tokens, porque o degradê do Hero lê o valor computado como hex.

Regra 60-30-10: o preto (`--paleta-preto`) ocupa cerca de 60% da área, a secundária (`--paleta-secundaria`) cerca de 30% e o destaque (`--paleta-destaque`) cerca de 10%. O destaque nunca é texto nem marcador sobre o fundo claro (daria 1,01:1 sobre `#EDEDEA`); sobre o claro vale `--cor-acento-texto` (`#4C6641`, 5,45:1 sobre `#EDEDEA` e 4,92:1 sobre `#E2E2DE`). A secundária nunca é texto no escuro. Contrastes que fixam a escolha: tinta escura sobre o fundo escuro 12,2:1; esmaecida escura 5,89:1; destaque e preto entre si 11,7:1; tinta clara sobre o fundo claro 11,6:1; esmaecida clara 5,14:1 sobre `#EDEDEA` e 4,64:1 sobre `#E2E2DE`; linha-forte escura sobre o fundo escuro 3,77:1 (para a borda dos componentes ficar visível).

Botão principal: usa `--cor-botao` e `--cor-sobre-botao` (`bg-botao text-sobre-botao`). No tom escuro é destaque com texto preto; no claro inverte, preto com texto destaque (11,7:1 nos dois), porque destaque sobre o claro quase some. O marcador do item em foco usa `--cor-acento` só sobre fundo escuro; nos blocos claros usa `--cor-tinta`.

Cabeçalho (lido por §7): `--cab-fundo`, `--cab-tinta`, `--cab-linha` valem, por padrão, os valores do tom escuro (`--paleta-preto`, `--paleta-branco`, `#454662`); `html[data-tom-cabecalho='claro']` os troca pelos do tom claro (`--paleta-claro`, `--paleta-preto`, `#C9C9C4`). Duração e curva: `--duracao-tom` e `--curva-tom` derivam de `--dur-curta` (240ms) e `--curva-movimento` (`cubic-bezier(0.16, 1, 0.3, 1)`), definidos na tabela de tokens do §2.

Outros: raios `0` e `2px` (`rounded-none`, `rounded-sm`); borda fina de 1 px; sem sombra em repouso. Espaçamentos: a lista do protótipo (0, 2, 4, 8, 12, 16, 20, 24, 32, 40, 48, 56, 64, 80, 96, 128) é a escala padrão do Tailwind (múltiplos de 4, mais `0.5` para 2), então não se redefine. Grade: margens laterais `px-5` (celular) e `px-16` (a partir de `lg`), vão `gap-4` e `gap-6`; conteúdo até 1440 px de largura, centralizado.

Breakpoints: base é celular (360); `md` 768; `lg` 1024 é onde o layout vira o de desktop (1440 é a largura de projeto). Não há frame em largura intermediária: entre 768 e 1023 vale o layout de celular com mais folga.

Fontes (`src/app/fontes.ts`, via `next/font/google`, `display: 'swap'`, subconjunto `latin`):
- `geist`: variável `--font-geist`, pesos 400, 500 e 600. Títulos e corpo.
- `geistMono`: variável `--font-geist-mono`, pesos 400 e 500. Rótulos, contador, faixa, MENU e botões mono.
- `@theme inline` liga `--font-sans` e `--font-mono` a elas. Nenhuma outra família.

Escala tipográfica: utilitários semânticos (`@utility` no CSS), cada um com tamanho, entrelinha, peso e espaçamento de letras, e já com a versão de celular abaixo de `lg`. Evita repetir par de classes em cada componente.

| Utilitário | Desktop | Celular | Peso | Letras |
|---|---|---|---|---|
| `t-hero` | 96/92 | 44/44 | 500 | -2% |
| `t-display-l` | 72/72 | 40/42 | 500 | |
| `t-display-m` | 48/52 | 32/36 | 500 | |
| `t-titulo-l` | 28/34 | 20/26 | 500 | |
| `t-titulo-m` | 20/26 | 20/26 | 500 | |
| `t-titulo-s` | 16/22 | 16/22 | 500 | |
| `t-corpo-l` | 22/32 | 18/28 | 400 | |
| `t-corpo-m` | 18/28 | 15/22 | 400 | |
| `t-corpo-s` | 15/22 | 15/22 | 400 | |
| `t-valor` | 36/40 | 24/30 | 500 | -1,5% |
| `t-botao` | 16/20 (compacto 14/18) | igual | 500 | |
| `rotulo` | 12/16, caixa alta | igual | mono 400 | +6% |
| `rotulo-s` | 11/14, caixa alta | igual | mono 400 | +6% |
| `contador` | 14/20 | igual | mono 400 | |
| `contador-grande` | 64/64 | igual | mono 400 | |
| `t-logo` | 22, SemiBold 600 | igual | 600 | -3% |

`rotulo` é a classe do rótulo mono `[TIPO] / [SETOR]`: Geist Mono, caixa alta, cor `text-esmaecida` por padrão (variante com tinta cheia por `text-tinta`). Ajuste fino de uma seção (tamanho que o frame mostra diferente) segue o frame.

Regras gerais em `globals.css`:
- foco visível global e `scrollbar-gutter: stable` em `html` (a barra reservada reduz a área visível: a "borda direita da janela" do retrato de Ada, §5.1, é a de `documentElement.clientWidth`, não a de `innerWidth`);
- regras do Lenis (`.lenis`, `.lenis-smooth`, `.lenis-stopped`, `[data-lenis-prevent]`) escritas à mão, sem importar CSS do pacote;
- `@media (prefers-reduced-motion: reduce)`: `scroll-behavior: auto`; o `:root` zera `--duracao-tom`, `--dur-curta`, `--dur-media`, `--dur-longa`, `--atraso-escalonado`, `--dur-menu-icone` e `--dur-zoom` (tokens do §2) e volta `--escala-zoom` a 1; a regra de `*`, `*::before` e `*::after` usa `animation-duration` e `transition-duration` de `0.01ms !important` (e `animation-iteration-count: 1`), não `animation: none` nem `transition: none`; `.carregamento { display: none }`. Esta regra cobre também a animação CSS do Carregamento (§5.10).

## §2 Movimento

### Provedor

`src/components/movimento/ProvedorMovimento.tsx` (cliente) envolve cabeçalho, página e rodapé nos dois layouts raiz.

- Registra os plugins uma vez (`registrarPlugins()`): `ScrollTrigger`, `SplitText` e `CustomEase`, todos de `gsap` (sem dependência nova).
- Sem redução de movimento: cria `new Lenis({ lerp: 0.1, autoRaf: false })`, liga `lenis.on('scroll', ScrollTrigger.update)`, `gsap.ticker.add((t) => lenis.raf(t * 1000))` e `gsap.ticker.lagSmoothing(0)`. A limpeza remove o ticker e chama `lenis.destroy()`. Com redução: Lenis não é criado e a rolagem é a nativa.
- A cada troca de rota (`usePathname`) e depois de `document.fonts.ready`: `ScrollTrigger.refresh()`.
- Revelação por atributo: depois da montagem e a cada troca de rota, procura `[data-revelar]` e aplica `revelarPorLinha` em cada um (valor vazio ou `rolagem`: dispara ao entrar na tela; `carregamento`: espera o sinal abaixo). Assim seções que são componentes de servidor só põem o atributo em seus títulos; não ganham arquivo cliente. A limpeza desfaz tudo.
- Revelação de itens por atributo: na mesma passada, chama `revelarItens()` (§2, Utilitários) para os `[data-revelar-item]` (tópicos e foto do Sobre, itens da grade do O que vem, entradas da Trajetória). Fica a cargo do provedor e da lib, de modo que as seções continuam componentes de servidor, só com o atributo e o índice `--i` no `style`.
- Marca `document.documentElement.dataset.movimento = 'ativo'` ao montar (e remove na limpeza). É o sinal "o JS rodou" que o CSS usa para ocultar o retrato do Hero (§5.1); sem JS o atributo não existe e tudo fica visível.
- Expõe por contexto `useMovimento(): { pausarRolagem(): void; retomarRolagem(): void; irAoTopo(): void; rolarAte(alvo: HTMLElement): void }`. `pausarRolagem` chama `lenis?.stop()` e põe `overflow: hidden` em `html`; `retomarRolagem` desfaz; `irAoTopo` faz `window.scrollTo(0, 0)` e, se o Lenis existe, `lenis.scrollTo(0, { immediate: true, force: true })`. `rolarAte` leva o `alvo` à janela com `lenis.scrollTo(alvo, { offset })`, compensando o cabeçalho fixo com um número próprio marcado `/* estimado */` no código; com movimento reduzido ou sem Lenis, rola de imediato (sem animação) com a mesma compensação. Usado pelo menu (RF-04, só `pausarRolagem` e `retomarRolagem`), pela abertura do caso (§8, as três) e pelo índice de Projetos (§5.3, `rolarAte`). Funciona com e sem Lenis.
- Âncoras da página (`#contato`): comportamento nativo do `Link`; o Lenis acompanha porque rola sobre o `scrollTop` real. Se a revisão achar o salto seco, liga-se a opção de âncoras do Lenis; não se cria função própria.

### Utilitários (`src/lib/movimento.ts`)

| Nome | Assinatura | Comportamento |
|---|---|---|
| `registrarPlugins` | `() => void` | idempotente; registra `ScrollTrigger`, `SplitText` e `CustomEase` |
| `duracaoToken` | `(nome: string) => number` | lê o token do `:root` com `getComputedStyle(document.documentElement)` e devolve segundos (aceita `ms` e `s`); fora do navegador ou token ausente, `0` |
| `numeroToken` | `(nome: string) => number` | idem, para valores numéricos sem conversão de unidade (ex.: `--deslocamento-revelar`, em px); `0` se ausente |
| `curvaToken` | `(nome: string) => string` | devolve o `ease` do GSAP para o token: `cubic-bezier(...)` é registrado uma vez com `CustomEase.create` (id `token<nome>`) e devolve o id; palavra-chave CSS (`ease-out`) passa direto; ausente, `'none'` |
| `movimentoReduzido` | `() => boolean` | lê `matchMedia`; `false` fora do navegador |
| `useMovimentoReduzido` | `() => boolean` | `useSyncExternalStore`; no servidor devolve `false` |
| `usePodeAnimar` | `() => boolean` | o inverso, também por `useSyncExternalStore`: `true` quando o navegador não pede redução de movimento; no servidor (e na hidratação) devolve `false`. Os efeitos de `components/ui/` o usam para decidir entre o texto final parado (servidor, sem JavaScript, movimento reduzido) e a animação. Acompanha a mudança da preferência em tempo real. |
| `revelarPorLinha` | `(el: HTMLElement, opcoes?: { gatilho?: 'rolagem' \| 'carregamento'; atraso?: number }) => () => void` | divide o texto em linhas (`SplitText`, tipo `lines`, máscara por linha, refazendo ao redimensionar e ao carregar a fonte) e sobe cada linha com `transform` e `opacity`. Deslocamento, duração, escalonamento e curva vêm dos tokens (`--deslocamento-revelar`, `--dur-longa`, `--atraso-escalonado`, `--curva-movimento`) pelos helpers acima. Com redução: não faz nada e devolve função vazia. Devolve a limpeza, que reverte a divisão. |
| `revelarItens` | `() => () => void` | procura `[data-revelar-item]` no documento; os que já estão visíveis na tela no momento da marcação (primeiro `getBoundingClientRect`) recebem direto `data-revelar-estado="visivel"` e não são observados; os demais recebem `data-revelar-estado="oculto"` e são observados por um `IntersectionObserver` (`rootMargin: '0px 0px -10% 0px'`); ao entrar na tela, passa a `"visivel"` e deixa de ser observado (uma vez por elemento). A animação é CSS (ver Tokens e revelação). Assim um item que já aparece na primeira tela não some e volta. Com redução: não marca nada e devolve função vazia. A limpeza desconecta o observador e remove `data-revelar-estado`. |
| `focoPorRolagem` | `(opcoes: { secao: HTMLElement; quantidade: number; aoMudar: (indice: number, progresso: number) => void }) => () => void` | um `ScrollTrigger` de `top top` a `bottom bottom` da seção; chama `aoMudar` a cada atualização com o índice (0 a `quantidade - 1`, `floor(progresso * quantidade)` limitado) e o progresso (0 a 1). Com redução: não cria nada. |
| `concluirCarregamento` | `() => void` | marca `document.documentElement.dataset.carregamento = 'fim'` e dispara o evento `carregamento:fim` |
| `carregamentoConcluido` | `() => boolean` | lê o mesmo atributo |
| `aguardarCarregamento` | `(limiteMs?: number) => Promise<void>` | resolve quando o atributo vira `fim` ou depois de `limiteMs` (padrão 2500), o que vier primeiro; resolve já se o atributo existir |

Não há função de contador em JavaScript: o contador do Carregamento é feito em CSS (§5.10), então nenhuma outra parte do site anima números.

### Tokens e revelação (`src/app/globals.css`)

Os tokens de movimento ficam num só lugar, o `:root`; CSS e GSAP leem o mesmo valor (o GSAP pelos helpers de `movimento.ts`). Cada token leva, na mesma linha, o comentário `/* medido */` (valor medido em campo) ou `/* estimado */` (valor escolhido por julgamento). Nenhum componente guarda número de duração ou curva próprio: ou usa o token, ou deriva dele.

| Token | Valor | Origem | Uso |
|---|---|---|---|
| `--dur-curta` | 240ms | estimado | trocas de cor e opacidade pequenas, efeito dos links do menu |
| `--dur-media` | 500ms | estimado | painel do menu, hover do Botao, resposta do acordeão, reveal simples do celular |
| `--dur-longa` | 900ms | estimado | revelação de linhas e de itens, retrato do Hero, deslize da faixa de Como eu trabalho |
| `--curva-movimento` | `cubic-bezier(0.16, 1, 0.3, 1)` | estimado | curva padrão de tudo que não é ícone nem zoom |
| `--atraso-escalonado` | 80ms | estimado | passo entre itens (`calc(var(--i) * var(--atraso-escalonado))`, e entre linhas) |
| `--deslocamento-revelar` | 24px | estimado | `translateY` inicial das revelações |
| `--dur-menu-icone` | 250ms | medido | giro das linhas do ícone do menu (§4) |
| `--curva-menu-icone` | `ease-out` | medido | idem |
| `--dur-zoom` | 500ms | medido | zoom das imagens dos projetos (§5.3) |
| `--curva-zoom` | `ease-out` | medido | idem |
| `--escala-zoom` | 1.05 | medido | escala final do zoom |

`--duracao-tom` e `--curva-tom` (§1) derivam de `--dur-curta` e `--curva-movimento`. No bloco `prefers-reduced-motion: reduce`, `--dur-curta`, `--dur-media`, `--dur-longa`, `--atraso-escalonado`, `--dur-menu-icone`, `--dur-zoom` e `--duracao-tom` vão a `0ms` e `--escala-zoom` volta a 1 (o zoom dos projetos, decorativo, não muda de tamanho), além da regra de `*` com duração de `0.01ms !important` (§1). As curvas não precisam de ajuste.

Revelação de entrada (regras em `globals.css`, só dentro de `@media (prefers-reduced-motion: no-preference)`, para que o estado oculto nunca exista com movimento reduzido):
- `[data-revelar-item][data-revelar-estado]`: `opacity: 0` e `translateY(var(--deslocamento-revelar))`; `[data-revelar-item='opacidade'][data-revelar-estado]` só `opacity` (sem deslocamento). `[data-revelar-estado='visivel']`: `opacity: 1`, sem transformação. Transição de `opacity` e `transform` com `--dur-longa` e `--curva-movimento`, e `transition-delay: calc(var(--i, 0) * var(--atraso-escalonado))`, com `--i` (índice do item na lista) no `style` inline do elemento. O estado oculto só existe depois que `revelarItens` marca o elemento: sem JS, ou com movimento reduzido, tudo fica visível.
- `html[data-movimento] [data-retrato]`: `opacity: 0` com transição de `--dur-longa`/`--curva-movimento`; `html[data-movimento][data-carregamento='fim'] [data-retrato]`: `opacity: 1` (§5.1).
- Só `transform` e `opacity` (nenhum layout shift: o elemento ocupa o lugar final desde o primeiro quadro).

Sinal de fim do carregamento: o Carregamento (§5.10) sempre termina marcando `data-carregamento="fim"` em `<html>`: ao fim da animação CSS de contador e barra (0,6 s, começo da dissolução), na primeira visita; imediatamente, se já foi visto na sessão ou se há redução de movimento. A animação de entrada do título do Hero (`data-revelar="carregamento"`) chama `aguardarCarregamento()` e só então roda. O limite impede que uma falha no Carregamento deixe o título parado.

Regras:
- Toda criação de animação passa por `gsap.context()` dentro de `useEffect` (ou `useLayoutEffect` quando precisa medir antes de pintar) e devolve `ctx.revert()`.
- Só `transform` e `opacity` (comum §7). Exceções deliberadas: transição de cor (cabeçalho contextual, links do menu, pergunta do acordeão) e `backdrop-filter` (desfoque do fundo do menu, que aparece pela `opacity` da camada, sem animar o valor do desfoque). Nenhuma animação provoca layout shift.
- Hooks que usam estas funções são componentes cliente (`'use client'`).

### Efeitos de texto e fundo (`src/components/ui/`)

Seis componentes adaptados de componentes públicos (a URL de origem fica em comentário no topo de cada arquivo), mais `src/lib/utils.ts` (`cn(...classes)`, junta nomes de classe e descarta valores falsos). `motion` entra aqui (comum §1); o GSAP e o CSS seguem com as revelações por atributo acima. Os valores abaixo são os do código integrado; se mudarem lá, muda aqui.

Regra comum a `BlurReveal`, `HighlightedText` e `SpecialText`: `usePodeAnimar()` (§2, Utilitários) é falso no servidor, sem JavaScript e com movimento reduzido, e nesses casos o componente mostra o estado final parado, sem estado oculto. `SlideUpText` e `AnimatedGradient` têm o tratamento próprio descrito na tabela. Os de texto mantêm o texto legível para leitor de tela (cópia em `sr-only` ou texto real no fluxo, com a parte animada em `aria-hidden`).

| Componente | Responsabilidade e valores |
|---|---|
| `BlurReveal` | Texto que entra letra a letra com `opacity` 0 a 1, `blur(12px)` a 0 e `y` de 10 px a 0. Props: `children: string`, `delay` (0 s), `speedReveal` (1,5, dá intervalo de 0,03 / 1,5 = 20 ms entre letras), `speedSegment` (0,5, dá 0,3 / 0,5 = 600 ms por letra), `as` (`p`), `inView` (falso: anima ao montar; verdadeiro: ao entrar na tela), `once` (verdadeiro), `trigger`, `letterSpacing`. Palavras não quebram no meio (`whitespace-nowrap`). |
| `HighlightedText` | Palavra com barra de acento que sobe e revela o texto sobre ela. Props: `from` (`bottom`), `delay` (0 s), `inView` (falso), `once` (verdadeiro). Mola (`spring`, `damping` 30, `stiffness` 300); a barra e a cópia do texto (cor `sobre-acento`) correm em sentidos opostos com a mesma mola, de modo que a palavra fica legível antes, durante e depois da passagem. Dispara com margem `0px 0px -10% 0px`, a mesma da revelação de itens (§2). Estado final: `bg-acento text-sobre-acento` parado. |
| `SlideUpText` | Texto que sobe de dentro de uma máscara, por palavra (`split="words"`), por caractere ou por linha. Props: `delay` (0 s), `stagger` (0,1 s), `from` (`first`), `transition` (`tween`, curva `[0.625, 0.05, 0, 1]`, 0,5 s), `autoStart` (verdadeiro), `inView` (falso), `once`, `wordClass`, `charClass`, `onStart`, `onComplete`. Referência: `startAnimation()` e `reset()`. O deslocamento escondido é 120%. O estado escondido já vem no HTML do servidor, para não haver ciclo visível, oculto, visível na hidratação; com movimento reduzido o CSS mostra a frase parada (`motion-reduce:transform-none!`) e sem JavaScript quem mostra é o chamador, pela classe `slide-up-char` (o `noscript` do Hero, §5.1). |
| `SpecialText` | Título que se embaralha em caracteres aleatórios (`_!X$0-+*#`) e se revela da esquerda para a direita. Props: `speed` (20 ms por quadro), `delay` (0 s), `inView` (falso), `once` (verdadeiro), `replay` e `replaySpeed` (12 ms). Dura `4 * número de letras` quadros: metade para os caracteres surgirem, metade para o texto real aparecer. Os espaços do original são mantidos em todo quadro e cada letra real fica invisível no fluxo, reservando a largura, de modo que nada muda de tamanho nem quebra de linha diferente durante o efeito. Letras ainda aleatórias usam `text-acento-texto`. Passar `replay` de falso a verdadeiro depois da primeira entrada toca a sequência de novo. |
| `AnimatedGradient` | Fundo em WebGL2 (`<div>` absoluto, `inset: 0`, `aria-hidden`; o `<canvas>` nasce no efeito e o contexto é liberado na limpeza). Cores lidas dos tokens ao montar (`--cor-fundo` como base e `--paleta-secundaria` como mancha, valores computados em hex), sem cor fixa no componente; `speed` (39 por padrão, 20 no Hero). Densidade de pixels limitada a 1,5. O laço só roda enquanto o elemento está na tela (`IntersectionObserver`). Sem WebGL2 ou com erro de shader nada é desenhado e o fundo da seção continua visível. Com movimento permitido a mancha entra com `opacity` de 0 a 1 em `--dur-longa` (900 ms) e `--curva-movimento` quando `aguardarCarregamento()` resolve; com movimento reduzido fica um quadro parado, já com opacidade 1. |
| `Marquee` | Faixa que corre sem fim, só em CSS (`marquee.module.css`, sem `motion` e sem `'use client'`). Props: `duration` (20 s), `direction` (`left`), `fade` (verdadeiro) e `fadeAmount` (10%), `pauseOnHover` (falso), `rotuloLista`. Os filhos são `<li>`; a lista é repetida uma vez para fechar o laço, e a cópia leva `aria-hidden` e `inert`. Pausa por `:hover` e `:focus-within` quando `pauseOnHover`. Com movimento reduzido: sem animação, cópia escondida, itens quebrando em linhas e sem máscara de esmaecimento. |

## §3 Componentes comuns

### `Botao` (`src/components/comum/Botao.tsx`)

Retângulo reto (raio 0). Variantes do protótipo (componente Botão, `2:38`):

| Prop | Tipo | Padrão | Notas |
|---|---|---|---|
| `variante` | `'principal' \| 'secundario'` | `'principal'` | principal: `bg-botao text-sobre-botao` (destaque com texto preto no tom escuro; preto com texto destaque no tom claro, §1), com quadrado "+" acoplado; secundário: contorno de 1 px em `--cor-tinta`, texto `--cor-tinta` |
| `tamanho` | `'padrao' \| 'compacto'` | `'padrao'` | altura 48 ou 44 |
| `quadrado` | `boolean` | `true` no principal, `false` no secundário | quadrado "+" desenhado em SVG |
| `href` | `string` | | interno (`/...`) usa `next/link`; `mailto:`, `https:` e `wa.me` usam `<a>`; externo abre em nova aba com `rel="noopener noreferrer"` |
| `externo` | `boolean` | deduzido do `href` | |
| `download` | `boolean` | `false` | |
| `onClick` | função | | sem `href` renderiza `<button type="button">` |
| `children` | `ReactNode` | | texto vem de `conteudo/`, nunca fixo no componente |
| `className`, `aria-label` | | | |

No celular, o botão compacto do cabeçalho perde o quadrado "+" (o cabeçalho passa `quadrado={false}` abaixo de `lg`, por classe).

Hover e foco do principal com quadrado (só `transform`, sem mudar largura nem altura):
- Em repouso, o rótulo fica à esquerda e o quadrado "+" à direita. O quadrado está num wrapper absoluto (`aria-hidden`, `pointer-events: none`) que cobre a área interna do botão, com o quadrado alinhado à direita; um espaçador invisível do tamanho do quadrado fica no fluxo, de modo que o botão tem sempre a mesma largura.
- Em `:hover` e `:focus-visible` (classe `group` no botão), o wrapper anda `translateX(-100%)`, levando o quadrado ao lado esquerdo, e o rótulo anda para a direita a largura do quadrado mais o gap (`translate-x-7`: 20 px do quadrado e 8 px do gap).
- As duas peças usam `transition: transform var(--dur-media) var(--curva-movimento)`. Com movimento reduzido o estado final aparece sem animar (a regra global do §1 zera a transição).
- Variante secundária e botão sem quadrado: sem movimento; só a troca de cor que já existia. Props e uso nos chamadores não mudam, e o nome acessível continua sendo o texto do botão.

### `EspacoReservado` (`src/components/comum/EspacoReservado.tsx`)

Bloco visível com borda tracejada em `--cor-linha-forte` e fundo `--cor-superficie`.

| Prop | Tipo | Notas |
|---|---|---|
| `rotulo` | `string` | texto visível, ex.: "Foto do Marcos: a enviar". É o nome acessível do bloco (texto real, sem `role="img"`). |
| `detalhe` | `string?` | segunda linha menor |
| `proporcao` | `string?` | valor CSS de `aspect-ratio`, ex.: `'860 / 552'` |
| `desativado` | `boolean?` | renderiza `<button type="button" disabled aria-disabled="true">` (currículo, RF-37): sem `href`, sem destino |
| `className` | `string?` | |

Não é `img` e não leva `alt`. Os dois textos vêm do conteúdo (`ImagemReservada`).

### `Moldura` (`src/components/comum/Moldura.tsx`)

| Prop | Tipo | Notas |
|---|---|---|
| `tipo` | `'notebook' \| 'celular'` | |
| `proporcao` | `string?` | valor CSS de `aspect-ratio` da moldura externa; sem ele vale `PROPORCAO_MOLDURA[tipo]` |
| `children` | `ReactNode` | imagem ou `EspacoReservado` dentro da tela |
| `className` | `string?` | |

Desenha a moldura em CSS (bordas com `--cor-linha-forte`, tela em `--cor-superficie`), com proporção externa fixa por `tipo`: notebook 860/552, celular 260/540 (padrões, exportados como `PROPORCAO_MOLDURA`). A largura é da coluna que a contém; a altura sai da proporção. Quando a tela é um print que tem proporção própria (os dois prints da página inicial do TeamUp, §5.3 e §6), o chamador passa `proporcao` com `largura / altura` do `ImagemArquivo` do print (`inicio-rh-vagas-desktop.png`: 1920 de largura; `inicio-vagas-celular.png`: 1170 por 2532), de modo que a moldura acompanha o arquivo e a imagem preenche a tela sem corte nem faixa (`object-fit: cover`, `object-position: top`). Quem usa `EspacoReservado` na tela mantém os padrões. A moldura do Projetos e a do topo do caso têm sempre a mesma proporção (o mesmo arquivo e o mesmo `tipo`), então a expansão do §8 usa escala uniforme. Aceita `data-print-alvo` por atributo (repassa props de `div`).

## §4 Cabeçalho, menu e rodapé

### Cabeçalho (`src/components/layout/Cabecalho.tsx`, cliente, prop `idioma`)

- `<header data-cabecalho>` fixo e flutuante, na posição e medidas do componente do protótipo (`2:131`, desktop 1392 por 64, celular 336 por 56). Cores só por `--cab-*` (§1 e §7). Contém, nesta ordem: logo MM (link para `rotaDoIdioma(idioma, '/')`, nome acessível vindo de `navegacao.ts`); botão MENU (`aria-expanded`, `aria-controls="menu"`, `aria-haspopup="dialog"`; no desktop leva, ao lado do texto, um ícone de duas linhas horizontais, decorativo e com `aria-hidden`; no celular continua sem ícone); alternador PT/EN; botão compacto "Vamos conversar" (EN "Let's talk").
- "Vamos conversar" é `Link` para `rotaDoIdioma(idioma, '/#contato')`: na home rola ao Contato (CA-05), no caso navega à home do idioma ancorada (RF-05).
- Alternador PT/EN: componente `AlternadorIdioma` exportado deste arquivo e reaproveitado pelo rodapé. `<nav aria-label>` com dois `Link`: cada um com `lang`, `hreflang` e `href = caminhoEquivalente(usePathname(), destino)`; o do idioma atual leva `aria-current="page"`.
- Sem escassez fabricada: nada de contagem, prazo ou urgência (RF-06). Todos os textos vêm de `navegacao.ts`.
- Guarda o estado `menuAberto`, o botão MENU por `ref` (para devolver o foco) e renderiza `MenuTelaCheia` enquanto `menuAberto` for verdadeiro. O menu só chama `aoFechar` ao terminar a animação de saída; é então que o Cabeçalho põe `menuAberto` em falso (o que desmonta o menu) e devolve o foco ao botão MENU.
- Durações e curvas do cabeçalho (cor, fundo, opacidade do logo e do alternador) usam só tokens: `--duracao-tom`/`--curva-tom` nas trocas de tom e `--dur-curta`/`--curva-movimento` na opacidade (§2, Tokens).

### Menu (`src/components/layout/MenuTelaCheia.tsx`, cliente)

Props: `{ idioma: Idioma; aoFechar: () => void; botaoMenuRef?: RefObject<HTMLButtonElement | null> }`. Montado só enquanto aberto (e durante a saída animada, descrita no último item).
- Estrutura: contêiner `fixed inset-0` com `role="dialog"`, `aria-modal="true"`, `id="menu"`, `aria-label`, acima do cabeçalho, com dois filhos: a camada de fundo e o painel.
  - Camada de fundo (`aria-hidden`): cobre a janela inteira, com `backdrop-filter: blur` (classe do Tailwind) e uma película da cor da tinta a 20% (valor `/* estimado */`); clicar nela fecha o menu. O desfoque só se vê a partir de `lg`, onde o painel não cobre a tela.
  - Painel (`.tom-escuro`): no celular, tela cheia (`h-full`); a partir de `lg`, desce do topo com a altura do próprio conteúdo (`h-auto`, limitada à janela, com rolagem interna se não couber). Repete a barra superior do protótipo (logo MM, alternador PT/EN, botão "Fechar" secundário), o que o RF-03 corrigido descreve como parte do painel: o painel cobre o cabeçalho e o foco fica preso nele, então essa barra precisa existir dentro dele. Além dela, os itens de navegação, os contatos e o texto de disponibilidade, nenhum outro item (CA-03).
- Botão "Fechar": o ícone são duas linhas (`aria-hidden`) que, ao abrir o painel, giram até formar um X, só com `transform` e `transition: transform var(--dur-menu-icone) var(--curva-menu-icone)` (250 ms, `ease-out`, medidos). Com movimento reduzido, o X já aparece formado.
- Itens de navegação (Início, Projetos, Sobre, Contato) em `t-display-l` com seta desenhada; cada um é `Link` para `rotaDoIdioma(idioma, '/#' + ancora)` (Início sem âncora) e fecha o painel ao ativar (CA-03). Efeito dos links: um único quadrado na cor de acento, posicionado na lista, acompanha o item sob o ponteiro ou com foco por `translateY` (nenhum quadrado por item); o texto do item troca de cor e anda um pouco em `translateX`, com `--dur-curta` e `--curva-movimento`; a seta desenhada continua. Sem item ativo, o quadrado fica oculto. Com movimento reduzido o estado final aparece sem animar. À direita (celular: abaixo): e-mail, WhatsApp, LinkedIn, GitHub (de `contatos`, texto visível = `textoVisivel`) e "Disponível para vagas e freelas" com marcador no acento (o único marcador fixo do painel; o quadrado dos links só existe sob ponteiro ou foco).
- Teclado e foco (RF-04): ao abrir, chama `pausarRolagem()` e move o foco para "Fechar"; um `keydown` no documento (ativo enquanto o menu está montado) prende Tab e Shift+Tab nos controles do menu e fecha com Esc; o resto da página (`#conteudo`, rodapé) recebe `inert` enquanto aberto; ao desmontar, `retomarRolagem()`, remove o `inert` e devolve o foco ao botão MENU (CA-04). Ficam como antes.
- Entrada e saída (GSAP, `--dur-media` e `--curva-movimento`, lidos pelos helpers do §2): a entrada começa ao montar, antes da pintura (`useLayoutEffect`). A camada de fundo vai de `opacity` 0 a 1 (é por isso que o desfoque aparece sem animar o valor do `blur`). O painel, a partir de `lg`, vai de `translateY` -100% a 0; no celular só de `opacity` 0 a 1. A saída é a mesma animação ao contrário e começa em `solicitarFechar`, usado por Fechar, Esc, clique no fundo e links (inclusive o logo e o alternador de idioma); uma trava (`fechandoRef`) ignora pedidos repetidos. Só no fim da saída o menu chama `aoFechar`, e o Cabeçalho o desmonta. O `Link` navega sem `preventDefault`, junto com a saída: o menu vive no layout, então a saída termina sobre a página nova. Com redução de movimento, abre e fecha sem animar e `aoFechar` é chamado de imediato.

Textos de `navegacao.ts` (PT, EN): Início, Projetos, Sobre, Contato (Home, Projects, About, Contact); Fechar (Close); Menu; Vamos conversar (Let's talk); Disponível para vagas e freelas (Available for jobs and freelance work); e-mail, LinkedIn, GitHub e "WhatsApp". Nenhum texto, `aria-label`, `alt` ou `title` contém o número do WhatsApp (CA-03). O WhatsApp abre em nova aba com `rel="noopener noreferrer"`. O menu não passou por rodada no Figma depois do acréscimo do WhatsApp: segue o requisito e o estilo das linhas de contato vizinhas.

### Rodapé (`src/components/layout/Rodape.tsx`)

- `<footer data-tom="escuro" class="tom-escuro">`, fora do `<main>`, no layout raiz, depois da página.
- Três colunas (celular: pilha): Navegação (os mesmos itens de `navegacao.ts`), Contato (e-mail, WhatsApp, LinkedIn, GitHub, mesmos rótulos e destinos do menu; o WhatsApp não foi redesenhado no Figma, segue o estilo das linhas vizinhas), Idioma (`AlternadorIdioma`, alvos de 44 px). Linha de crédito "© 2026 Marcos Milezarek · Erechim/RS" (EN: "Erechim, Brazil"). Sem formulário, campo, newsletter nem número escrito (RF-42, CA-42).
- "Milezarek" em Geist Medium, letras -3%, tamanho `clamp(70px, 20vw, 288px)`, texto real (nome acessível, CA-41), dentro de um contêiner com `overflow: clip` e altura de cerca de três quartos da linha, de modo que a parte de baixo das letras é cortada pela borda inferior da janela. É exceção deliberada ao teto de Display; o corte não gera rolagem horizontal (CA-83).
- Textos próprios em `conteudo/rodape.ts`; links e contatos importados de `navegacao.ts`.
- Faixa de tecnologias: no topo do rodapé, acima das colunas, com filete inferior de 1 px, `py-5` (`md:py-6`). Um `Marquee` (§2, Efeitos de texto e fundo) com `duration={40}`, `direction="left"`, `fade` com `fadeAmount={10}` e `pauseOnHover`, em `t-titulo-m text-esmaecida`. Os itens vêm de `rodape.stacks` (nomes de tecnologia, texto puro) e `rodape.rotuloStacks` (PT "Tecnologias com que trabalho", EN "Technologies I work with"), cada um seguido de um quadrado de 8 px `bg-linha-forte` com `aria-hidden`. A lista tem esse rótulo como nome acessível e a cópia do laço fica de fora da árvore de acessibilidade.
- Entrada da faixa: o contêiner leva `data-revelar-item="opacidade"` (só `opacity`, §2) com a duração trocada para `--dur-media` (500 ms), sem atraso.
- Pausa pelo teclado (WCAG 2.2.2): o `Marquee` recebe `role="group"`, `aria-label` e `tabIndex={0}`; com foco nele, `:focus-within` pausa a rolagem. O foco visível é um contorno de 2 px na cor da tinta, recuado para dentro, desenhado no contêiner (`has-[:focus-visible]`), porque o `Marquee` remove o contorno do próprio elemento. Com movimento reduzido a faixa não corre e vira texto em linhas.
- O Rodapé é componente cliente (`'use client'`).

## §5 Página inicial

Convenções de todas as seções (`src/components/inicio/*.tsx`):
- Prop `idioma: Idioma`; texto de `conteudo/inicio/<secao>.ts` com `traduzir`. Componente de servidor, salvo onde a seção diz que é cliente.
- Raiz: `<section id="<ancora>" data-tom="escuro|claro" className="tom-escuro|tom-claro bg-fundo text-tinta" aria-labelledby="titulo-<ancora>">`, com o título em `<h2 id="titulo-<ancora>" data-revelar>`. O tom de cada seção está no §7. O Hero usa `h1`.
- Sem cartão, ícone decorativo nem selo colorido; filete de 1 px (`border-linha`) separa linhas.
- Cada seção ocupa pelo menos a altura da janela quando o frame mostra isso; não há `overflow` diferente de `visible` ou `clip` em ancestral de elemento `sticky`.

### §5.1 Hero (`Hero.tsx`, `inicio/hero.ts`)

- Tom escuro, `id="inicio"`, componente cliente. Título `h1` (frase do RF-07) em `t-hero`, quatro linhas no desktop, com `SlideUpText` por palavra (§2, Efeitos de texto e fundo) no lugar de `data-revelar="carregamento"`: a frase sobe só depois do fim do carregamento (`aguardarCarregamento()` chama `startAnimation()` quando `usePodeAnimar()` é verdadeiro). Depois, na ordem do documento: linha de cargo e local; dois botões ("Entrar em contato" principal para `#contato`, "Ver projetos" secundário para `#projetos`); faixa inferior em mono com `Java · Spring Boot · React · MySQL · Python · Docker`, texto puro, sem ícones nem selos (RF-11). Sem cartão e sem legenda de crédito.
- Retrato de Ada à direita: `next/image` com `priority`, `ImagemArquivo` de `hero.ts` (`/imagens/ada-lovelace-recorte.png`, `largura`, `altura`), contêiner colado à borda direita da área visível, a de `documentElement.clientWidth` (sem margem lateral; §1) e alinhado à base; no celular, 184 por 252 px até a faixa da stack. `alt` PT e EN com autor, data e domínio público (comum §8). `hero.ts` guarda também a procedência (URL, autor, data, licença) como dado, sem exibi-la.
- Retrato (só o bloco do desktop, `hidden lg:block`, com `data-retrato`): entra por `opacity` quando `html[data-carregamento='fim']` aparece, com `--dur-longa` e `--curva-movimento` (§2, Tokens e revelação). Antes disso fica transparente, mas só se o JS já marcou `html[data-movimento]` e o movimento não está reduzido; sem JS ou com redução, o retrato está visível desde o primeiro quadro. Como o bloco já ocupa o lugar final, não há layout shift. O retrato do celular não anima.
- Fundo: `AnimatedGradient` com `speed={20}` é o primeiro filho da seção, atrás do retrato e do texto (§2, Efeitos de texto e fundo). O bloco de texto leva por trás uma camada `aria-hidden` de `bg-fundo/85` com sombra difusa na mesma cor, para manter o contraste com borda suave; a faixa da stack leva a mesma camada (`bg-fundo/85`). Sem WebGL2 ou com erro no shader, nada é desenhado e vale o fundo da seção (`bg-fundo`); com movimento reduzido, quadro parado.
- Entradas em sequência depois da frase, pela `Entrada` (componente local do Hero, um `motion.div`; único uso de `motion` fora de `components/ui/`, comum §1), liberadas quando a frase termina (`onComplete` do `SlideUpText`). Curva `[0.16, 1, 0.3, 1]` (a de `--curva-movimento`, copiada porque a biblioteca não lê variável CSS):

  | Elemento | `opacity` | `y` inicial | Duração | Atraso |
  |---|---|---|---|---|
  | Mancha do `AnimatedGradient` | 0 a 1 | sem | 900 ms (`--dur-longa`) | no fim do carregamento (não espera a frase) |
  | Cargo e local | 0 a 1 | 24 px | 400 ms | 0 |
  | "Entrar em contato" | 0 a 1 | 24 px | 400 ms | 80 ms |
  | "Ver projetos" | 0 a 1 | 24 px | 400 ms | 160 ms |
  | Faixa da stack | 0 a 1 | sem (só fade) | 500 ms | 360 ms |

- Sem salto na hidratação: o estado escondido (`opacity: 0` e deslocamento) já está no HTML do servidor, na frase (§2, `SlideUpText`) e nas `Entrada`, então não existe o ciclo visível, oculto, visível. Com movimento reduzido, `motion-reduce:opacity-100!` e `motion-reduce:transform-none!` mostram tudo parado; sem JavaScript, um `<noscript>` com `<style>` (`.entrada-hero, .slide-up-char` com `opacity: 1` e `transform: none`, `!important`) revela o estado final.
- Sem animação própria além das acima e do fade-in do retrato.

### §5.2 Sobre (`Sobre.tsx`, `inicio/sobre.ts`)

- Tom claro, `id="sobre"`, título "Sobre" (alvo do item Sobre do menu). Quatro tópicos, na ordem do RF-13, em `<ul>`: valor em `t-valor` e detalhes em `t-corpo-s` esmaecido, cada linha com filete. Textos exatos do RF-13; nada de "previsto"; nenhum número animado (RF-14 removido), então não há contador nesta seção.
- Foto: `next/image` com `foto` de `sobre.ts` (`ImagemArquivo`, `/imagens/marcos-recorte.webp`, 900 por 946, recorte sem fundo; comum §8), `object-contain`. Celular: foto de 100 px de largura ao lado do título e tópicos em coluna. De 1024 a 1279 px: foto de 320 px à esquerda, centrada na altura da lista, que fica à direita. A partir de 1280 px: a foto ocupa a altura exata do `<ul>` (célula esticada, imagem absoluta encostada embaixo à direita, com `top: -0.2119%` e `height: 100.2119%` para descontar a margem transparente de 2 px do topo do arquivo).
- Revelação na rolagem (§2, Tokens e revelação, e Efeitos de texto e fundo): o título segue com `data-revelar`; a seção continua componente de servidor.
  - `<li>` de tópico com `data-revelar-item="traco"` e o índice em `--i`: o item não some nem sobe (`opacity` 1, sem transformação e sem transição); só o traço anima. O traço (2 px de altura, 40 px de largura, em `acento-texto`) é o `::before` da linha e cresce de `scale: 0 1` a `1 1` em `--dur-traco` (400 ms) com `--curva-traco`, com atraso de `--i * --atraso-escalonado`. Com o ponteiro sobre a linha (só com movimento permitido), o `::after` estende o traço até a largura da linha em `--dur-marcador` (200 ms) e o texto se desloca 0,25 rem à direita.
  - Ícone do tópico: `opacity` 0 a 1 e `scale` 0,9 a 1 em `--dur-icone` (300 ms), com o mesmo atraso do traço.
  - Texto: `valor` e `detalhes` de cada tópico usam `BlurReveal` com `inView` (§2, Efeitos de texto e fundo); `valor` sem atraso e `detalhes` com `delay` de 0,2 s.
  - Foto: o contêiner (`data-revelar-item="foto"`) fica parado e é o que o observador vigia; a imagem entra de baixo para cima por `clip-path` (`inset(100% 0 0 0)` a `inset(0)`) e `scale` de `--escala-zoom` (1,03) a 1, com `transform-origin` em `50% 100%`, `--dur-foto` (600 ms) e `--curva-traco`. Motivo: o `clip-path` no próprio elemento observado impediria o `IntersectionObserver` de vê-lo.
  - Com movimento reduzido, os estados ocultos não existem (regras só em `no-preference`), `--dur-traco`, `--dur-icone`, `--dur-foto` e `--dur-marcador` vão a 0 ms e o `BlurReveal` mostra o texto final parado.

### §5.3 Projetos (`Projetos.tsx`, `useProjetoEmFoco.ts`, `inicio/projetos.ts`)

- Tom escuro, `id="projetos"`, cliente. Estrutura: coluna esquerda com título e índice de três miniaturas, presa com `position: sticky` (técnica escolhida em vez de `pin` do ScrollTrigger, que cria espaçador e quebra com Lenis e troca de rota); coluna direita com os três projetos em sequência. Celular: índice compacto no alto, print em moldura, legenda, e o início do próximo print aparecendo embaixo.
- `projetos.ts`: `destaques` (slug, rótulo `[TIPO] / [SETOR]`, nome, resumo, texto de "Ver caso", `moldura`, `print: ItemVisual`, `telaSobreposta?: ItemVisual`) e `secundarios` (nome, frase, URL do repositório). Guarda os slugs como texto; não importa de `casos/`.
- TeamUp: print = `/imagens/teamup/inicio-rh-vagas-desktop.png` (1920 de largura) em `Moldura` de notebook, com `/imagens/teamup/inicio-vagas-celular.png` (1170 por 2532) em `Moldura` de celular sobreposta ao canto inferior direito (alt PT e EN que descrevem a tela). As duas molduras recebem `proporcao` do próprio arquivo (§3). O bloco do TeamUp usa 2 arquivos de imagem distintos, um por elemento `img`; nenhum deles é da galeria do caso (a galeria usa outros quatro arquivos, §6; a imagem de login não aparece no bloco). Patrimonial: `EspacoReservado` "Print da página inicial do Inventário Patrimonial: a enviar" em notebook. Gastos: "Print da página inicial da Gestão de Gastos: a enviar" em celular. Exatamente dois espaços reservados no bloco (CA-20).
- O print inteiro é um `Link` para `rotaDoIdioma(idioma, '/projetos/<slug>/')` e há também o link visível "Ver caso" (RF-21). Nome acessível do link do print: com imagem de arquivo, `aria-label` "Ver caso: <nome>"; quando o conteúdo é espaço reservado, sem `aria-label`: o nome vem do conteúdo e é o texto visível do espaço reservado seguido de um trecho só para leitor de tela (`sr-only`), no formato `<rótulo visível>. Ver caso: <nome>` (ex.: "Print da página inicial do Inventário Patrimonial: a enviar. Ver caso: Inventário Patrimonial"). Assim o nome sempre contém o texto visível (critério 2.5.3). Motivo: `aria-label` sozinho esconderia o texto visível do nome; alternativa descartada: ocultar o texto do espaço reservado dentro do link, que o tiraria da vista de quem o lê na tela. A moldura de notebook do print leva `data-print-alvo` (§8).
- `useProjetoEmFoco(quantidade: number): { emFoco: number; registrar: (i: number) => (el: HTMLElement | null) => void }`: `IntersectionObserver` com `rootMargin: '-50% 0px -50% 0px'` sobre os três blocos; o que cruza o meio da janela é o em foco. O índice marca o item com `aria-current="true"` e o marcador no acento (único marcador no acento do bloco); os demais, em `text-esmaecida`. Com redução de movimento o marcador troca sem transição.
- Clique no print ou em "Ver caso": só em clique primário sem tecla modificadora, chama `guardarRetangulo(slug, molduraDoPrint)` (§8) e deixa a navegação seguir; nunca chama `preventDefault` e não impede Enter.
- Índice que rola: os itens do índice lateral (desktop) são `<button type="button">` (nome acessível: nome do projeto) e os botões do índice compacto do celular, que antes não tinham ação, fazem o mesmo: ao ativar, chamam `rolarAte(bloco)` de `useMovimento()` (§2) com o bloco do projeto correspondente (os mesmos elementos que `registrar` já guarda). O `aria-current` e o marcador continuam vindo de `useProjetoEmFoco`. Com movimento reduzido ou sem Lenis, a rolagem é imediata. Dentro de cada `<button>` só há conteúdo de fraseado: os textos do item são `<span>` (com `display: block` quando preciso), nunca `<p>` ou `<div>`.
- Zoom no hover: a imagem do print (o `img`, não a moldura) faz `transform: scale(var(--escala-zoom))` em `:hover` e `:focus-visible` do link do print, com `transition: transform var(--dur-zoom) var(--curva-zoom)` (500 ms, `ease-out`, 1,05, medidos). A moldura, que recorta com `overflow: hidden` na tela, não muda de tamanho: `data-print-alvo` e o retângulo que `guardarRetangulo` lê (§8) são os da moldura, nunca escalados, e o zoom não gera layout shift. Com movimento reduzido, `--escala-zoom` volta a 1 (§2), então a imagem não muda de tamanho no hover.
- Secundários: lista de exatamente dois itens (Otimização Windows e API de tarefas), cada um com uma frase e link só para o GitHub (`https://github.com/MarcosMilezarek/otimizacao-windows` e `.../to-do-list`), em nova aba. Nenhum link para demo nem para o repositório do Patrimonial (CA-23).

### §5.4 Como eu trabalho (`ComoTrabalho.tsx`, `useEtapaEmFoco.ts`, `inicio/como-trabalho.ts`)

- Tom claro, `id="como-trabalho"`, cliente. Título `h2` com `data-revelar`; lista ordenada `<ol>` das quatro etapas (números e títulos exatos do RF-24, de `como-trabalho.ts`). Cada `<li data-etapa>` tem um marcador quadrado, o número (`rotulo`) e o título em `h3` (`t-titulo-l`). Não há `img` na seção: o visual de cada etapa é um painel decorativo desenhado em CSS (`PainelDaEtapa`, com `aria-hidden`), e o sentido da etapa está só no texto dela.
- Arquivos: `ComoTrabalho.tsx` (estrutura), `useEtapaEmFoco.ts` (foco por rolagem), `ComoTrabalho.module.css` (quadro, faixa, painel, placa e as variantes por etapa) e `ProcessVisuals.tsx` com `ProcessVisuals.module.css` (os quatro desenhos: `RequirementsVisual`, `ModelingVisual`, `BuildCiVisual`, `DeployVisual`, cada um com a prop `size`, um comprimento CSS). `ProcessVisuals.module.css` guarda só os estilos dos desenhos; moldura, painel e placa ficam em `ComoTrabalho.module.css`, e a borda do frame do desenho some dentro da placa por seletor (`.placa > div`), sem tocar no TSX dos desenhos. Cada `PainelDaEtapa` passa `size="clamp(8rem, 26vw, 16rem)"`, de modo que o desenho ocupa cerca de 60% do quadro (o valor é estimado). A cor de acento chega aos desenhos por `--accent` no `.painel` (`--cor-acento-texto` por padrão; `--paleta-destaque` nos painéis escuros). Tons dos painéis, por tokens da paleta: claros na família da secundária (etapa 1, secundária a 15% sobre `--paleta-claro`) e do destaque (etapa 3, destaque a 30% sobre `--paleta-claro`); escuros em `--paleta-preto` (etapa 2) e `--paleta-secundaria` (etapa 4), com tinta `--paleta-branco`.
- Um só conjunto de etapas para todos os modos; muda onde o painel aparece. Há dois modos, escolhidos por `fixo = telaPermiteFixar && !movimentoReduzido`, com `telaPermiteFixar` = `(min-width: 48rem) and (min-height: 38rem)` (lida por `useSyncExternalStore`; no servidor, falso):
  - fluxo (HTML estático e sem JavaScript, celular, janela baixa, redução de movimento): seção com `py-24 lg:py-32` e coluna estreita; cada `<li>` mostra o seu painel logo abaixo do título (`data-visual-em-fluxo`). Sem pinning.
  - fixo (a partir de 768 px de largura e 38 rem de altura, sem redução): a seção tem altura `320svh` e o contêiner interno fica `sticky` (`top-20`, altura `100svh - 5rem`), em duas colunas: a lista à esquerda e o quadro à direita. Não há `overflow` diferente de `visible` ou `clip` em ancestral do `sticky`.
- Quadro e faixa (modo fixo; `ComoTrabalho.module.css`): `[data-quadro-etapas]` (`.quadro`, `aria-hidden`, proporção 4/5, `overflow: hidden`, borda de 1 px) é a máscara; dentro dele, `[data-faixa-etapas]` (`.faixa`) empilha os quatro painéis, cada um com 100% da altura do quadro. A faixa se desloca por `transform: translateY(calc(-100% * var(--etapa, 0)))`, com `--etapa` (0 a 3) no `style` da faixa, e `transition: transform var(--dur-longa) var(--curva-movimento)` aplicada só quando a faixa tem `data-animar`. Motivo: transição CSS em vez de `gsap.quickTo`, porque o deslize é só um destino por etapa (CSS basta, usa os tokens e não precisa de timeline); alternativa descartada: `quickTo` sobre o progresso contínuo. Altura do quadro não muda, então nenhuma troca de etapa causa layout shift.
- `useEtapaEmFoco(quantidade: number): { secaoRef: RefObject<HTMLElement | null>; emFoco: number | null; fixo: boolean }`:
  - fixo: usa `focoPorRolagem` (§2) e, a cada mudança de índice, grava `--etapa` na faixa com `style.setProperty` (sem render) e guarda `emFoco` em estado (poucas atualizações). Na primeira posição, `data-animar` só é posto no quadro seguinte, para a faixa chegar à etapa inicial sem animar a entrada.
  - fluxo, sem redução: para cada etapa, um reveal simples do painel (`translateY` de `--deslocamento-revelar` e `opacity` de 0,75 a 1, `--dur-media`, `--curva-movimento`, uma vez, quando a etapa chega a 85% da janela), e um `ScrollTrigger` por etapa que marca `emFoco` quando a etapa passa de 60% da janela. Valores de duração, curva e deslocamento vêm dos helpers do §2.
  - redução de movimento: nenhum `ScrollTrigger` é criado, `emFoco` é `null` e a seção está no modo fluxo.
- Etapa em foco: `aria-current="step"` no `<li>`; número e título em `--cor-tinta` e marcador quadrado de 8 px cheio na cor de acento; as outras em `text-esmaecida` com marcador transparente. No modo fixo, o texto da etapa em foco se desloca 1 rem à direita (`translate`). Transição de `color` e `translate` com `--duracao-tom` e `--curva-tom`, só com movimento permitido. Sem `emFoco` (redução ou antes do primeiro cálculo), todas as etapas em tinta cheia e sem marcador preenchido.
- Título embaralhado: o texto do `h3` de cada etapa é um `SpecialText` (§2, Efeitos de texto e fundo) com `inView` e `once`, velocidade padrão (20 ms por quadro) e `delay` de `índice * 0,08 s` (espelha `--atraso-escalonado`), de modo que as quatro entram em sequência quando a lista aparece. `replay={emDestaque}` e `replaySpeed={12}`: toda vez que a etapa passa a ser a em foco, depois de a primeira entrada ter terminado, o título se embaralha de novo, mais rápido. As letras ainda aleatórias usam `text-acento-texto`. O número (`rotulo`) e o marcador não mudam. O nome acessível é o texto real (cópia em `sr-only`).
- Com redução de movimento: sem `ScrollTrigger`, sem transição e sem fixar; as quatro etapas em fluxo, cada painel visível sob a sua etapa; os títulos aparecem como texto parado (`usePodeAnimar()` falso), sem embaralhar.

### §5.5 O que vem em cada sistema (`OQueVem.tsx`, `inicio/o-que-vem.ts`)

Tom escuro, `id="o-que-vem"`, servidor. Grade 3 por 2 a partir de `lg`, 2 colunas em `md`, 1 coluna no celular; seis itens (testes, CI, migrações versionadas, segurança, deploy próprio, documentação), cada um com filete no topo, rótulo `rotulo` e uma frase em `t-corpo-l`. Os itens da grade levam `data-revelar-item` e o índice em `--i` no `style` (revelação escalonada, §2). Em cada frase, os termos de `destaques` (lista por idioma em `o-que-vem.ts`, ex.: "JUnit 5" e "pytest", "GitHub Actions", "Flyway") são envolvidos em `HighlightedText` (§2, Efeitos de texto e fundo), com `from="bottom"`, `inView` e `once`. O destaque só começa depois que a revelação do item termina: `delay` = 0,9 s (`--dur-longa`) + `índice do item * 0,08 s` (`--atraso-escalonado`) + `posição do destaque na frase * 0,12 s`. Esses números ficam em constantes no componente, que as declara como espelho dos tokens (o `delay` da biblioteca é em segundos e não lê variável CSS). A frase continua com o texto inteiro e legível: o destaque não altera o texto lido pelo leitor de tela. A seção segue componente de servidor. Título: PT "O que vem em cada sistema", EN "What every system ships with". Textos fixados aqui (as frases não levam ponto final; só tecnologias do RF-27, CA-28):

| Rótulo PT | Frase PT | Rótulo EN | Frase EN |
|---|---|---|---|
| Testes | Unidade e integração com JUnit 5, Mockito e MockMvc; pytest e Vitest onde o projeto pede | Tests | Unit and integration tests with JUnit 5, Mockito and MockMvc; pytest and Vitest where the project calls for them |
| CI | GitHub Actions roda build e testes a cada alteração enviada | CI | GitHub Actions runs build and tests on every pushed change |
| Migrações versionadas | Mudanças de banco versionadas com Flyway | Versioned migrations | Database changes versioned with Flyway |
| Segurança | Autenticação com Spring Security e JWT; senhas protegidas com BCrypt | Security | Authentication with Spring Security and JWT; passwords protected with BCrypt |
| Deploy próprio | VPS própria com Linux; Docker onde o projeto usa | Own deployment | own VPS with Linux; Docker where the project uses it |
| Documentação | Requisitos e arquitetura documentados, com diagramas UML | Documentation | Requirements and architecture documented, with UML diagrams |

- Migrações: a frase cita só Flyway (nenhuma ferramenta de migração Python, nenhuma menção a Alembic).
- Deploy próprio: o texto é exatamente o da tabela (PT "VPS própria com Linux; Docker onde o projeto usa", EN "own VPS with Linux; Docker where the project uses it"), igual ao RF-27, e vale para os três sistemas: Docker só onde o projeto o usa (Gestão de Gastos). Motivo: o TeamUp não usa Docker, e a etapa 04 e o caso TeamUp mostram a implantação dele sem Docker (§9); um texto que dissesse "com Docker" para todos contradiria o próprio site (RNF-05). Alternativa descartada: "com Docker sobre Linux", que é falso para o TeamUp. Na EN a frase começa em minúscula, como no requisito; o componente não capitaliza.
- Esta seção não passou por rodada no Figma depois do ajuste; segue este texto e o layout dos frames.

### §5.6 Trajetória (`Trajetoria.tsx`, `inicio/trajetoria.ts`)

Tom claro, `id="trajetoria"`, servidor. Dois grupos, cada um com título `h3` e `<ol>` própria, na ordem do RF-29: "Experiência profissional" (Técnico em Informática, Creral, jun/2024 a atual; Monitor de Informática, Instituto Mix, jun/2023 a jan/2024) e "Formação" (Análise e Desenvolvimento de Sistemas, IFRS Erechim, jan/2024 a dez/2026 (concluída); Técnico em Informática, IFRS, 2021 a 2023). Cada entrada: período em mono, cargo ou curso em `t-titulo-l`, instituição em `text-esmaecida`, marcador quadrado de 10 px (cheio na entrada atual, vazado nas demais) sobre um fio de 1 px por grupo. Cada entrada (`<li>`) leva `data-revelar-item` e o índice em `--i` no `style` (revelação escalonada, §2). "atual" (EN "present") e "concluída" (EN "completed") aparecem no texto do período (RF-30). Nenhuma entrada usa "previsto". O frame do protótipo mostra a Trajetória em uma lista só; o agrupamento em dois vem do requisito, com o mesmo estilo de linha do tempo repetido em cada grupo.

### §5.7 Contato (`Contato.tsx`, `inicio/contato.ts`)

Tom claro, `id="contato"`, servidor.
- Título "Vamos conversar." (EN "Let's talk.") em `t-display-l` (celular: `t-display-m` ao lado da foto).
- Quatro linhas de contato com filete e seta desenhada, vindas de `contatos` em `navegacao.ts` (e-mail `mailto:`, WhatsApp, LinkedIn, GitHub), sem duplicar dado. O WhatsApp mostra o texto "WhatsApp"; o número só existe no `href` (CA-34, CA-39). Links externos em nova aba com `rel="noopener noreferrer"`.
- Botão principal (cores do §1) ("Escrever por e-mail" / "Send an email") com `href` `mailto:marcosmilezarek@gmail.com` (RF-35).
- Currículo: `contato.ts` tem `curriculo: { arquivo: string | null; rotuloIndisponivel; detalhe; rotuloDisponivel }`. Com `arquivo === null`: `EspacoReservado desativado` com "Currículo em PDF: em breve" e o detalhe "PDF em português, sem telefone" (também na página em inglês, com o rótulo em inglês indicando que o PDF é em português). Com valor: `Botao` com `href={caminhoPublico(arquivo)}` e `download` (comum §8).
- Foto: `EspacoReservado` "Foto do Marcos: a enviar" ou imagem (mesma regra da Sobre).
- Sem `form`, `input`, agendamento nem sequência de telefone em texto, `alt`, `aria-label` ou `title` (CA-39). O WhatsApp no Contato não passou por rodada no Figma: linha igual às vizinhas.

### §5.8 Montagem e âncoras (`PaginaInicial.tsx`)

`PaginaInicial({ idioma })` renderiza `<main id="conteudo">` com as seções nesta ordem e âncoras (constantes `ANCORAS` de `navegacao.ts`), e por fim `<TomDaRolagem />`:

| Ordem | Seção | `id` | Tom |
|---|---|---|---|
| 1 | Hero | `inicio` | escuro |
| 2 | Sobre | `sobre` | claro |
| 3 | Projetos | `projetos` | escuro |
| 4 | Como eu trabalho | `como-trabalho` | claro |
| 5 | O que vem em cada sistema | `o-que-vem` | escuro |
| 6 | Trajetória | `trajetoria` | claro |
| 7 | Perguntas | `perguntas` | escuro |
| 8 | Contato | `contato` | claro |

Carregamento (antes de tudo), Cabecalho (antes do `main`) e Rodape (depois, tom escuro) ficam nos layouts raiz, não em `PaginaInicial` (comum §2). Os destinos do menu são Início (topo), Projetos, Sobre e Contato; "Entrar em contato" vai a `#contato`, "Ver projetos" a `#projetos`, "Vamos conversar" a `#contato`. Rolar a âncora leva o bloco ao topo da janela (as seções não têm margem de rolagem; o cabeçalho flutua sobre o bloco).

### §5.9 Perguntas (`Perguntas.tsx`, `inicio/perguntas.ts`)

Tom escuro, `id="perguntas"`, cliente. Título "Perguntas" (EN "Questions") à esquerda e a sanfona à direita no desktop. Cinco itens, textos exatos do RF-33 (resposta de trabalho remoto idêntica ao requisito), todos fechados no início (RF-32).
- Cada item: `<h3>` contendo um `<button type="button" aria-expanded aria-controls="resp-N" id="perg-N">`; a resposta é `<div id="resp-N" role="region" aria-labelledby="perg-N">`. Enter e Espaço funcionam por serem `button` nativo.
- Ícone de mais e menos desenhado em SVG: duas barras, a vertical com `transform: scaleY(0)` ao abrir, com transição de `--duracao-tom` e `--curva-tom`.
- Abrir e fechar sem animar altura: a altura da linha muda de uma vez, sem `grid-template-rows` nem `transition-all` (nenhuma linha se sobrepõe a outra durante a troca). Fechada, a resposta não é renderizada na tela (`hidden`, que a tira também da leitura e do foco); sem JavaScript o texto está no HTML (RF-46). Aberta, só a resposta anima: entra com `opacity` (de 0 a 1) e `translateY` (de `--deslocamento-revelar` a 0), com `--dur-media` e `--curva-movimento`, pelo estado inicial `starting:` do CSS (a transição roda quando o elemento passa a ser exibido). Com redução de movimento: sem transição, estado final direto.
- Espaçamento: o `pb-7` da resposta fica dentro do próprio bloco da resposta (que só existe aberto), e não no invólucro, para não vazar altura no estado fechado.
- Pergunta fechada em `text-esmaecida`; ganha contraste (`text-tinta`) em hover e foco do botão e fica em `text-tinta` quando aberta, com transição de cor de `--dur-curta` e `--curva-movimento` (cor é exceção da regra de só `transform` e `opacity`, §2).
- Marcador no acento só no item aberto (o único da seção). Cada item abre e fecha independentemente.

### §5.10 Carregamento (`layout/Carregamento.tsx`, `conteudo/carregamento.ts`)

- Cliente, montado nos dois layouts raiz antes do `ProvedorMovimento`. Renderiza no HTML estático: `<div class="carregamento" aria-hidden="true">` fixo, `z-index` acima do cabeçalho, fundo `--cor-fundo` escuro, monograma "MM" grande ao centro, contador mono (`068 / 100`) no canto inferior esquerdo e barra de progresso de 4 px no acento na borda inferior (único marcador no acento da tela). Rótulo acessível do monograma e do contador em `carregamento.ts` (PT e EN), usado só se o elemento for exposto.
- Primeira visita (sem a flag): o conteúdo da página fica coberto desde o primeiro quadro (a cobertura já está no HTML). A linha do tempo é CSS, de duração fixa, presente no HTML estático e independente da hidratação (motivo: em aparelho ou rede lentos o JavaScript só roda depois de segundos, e o contador e a saída não podem esperar por ele, RF-43 e CA-43; alternativa descartada: animar o contador em JavaScript e aceitar que a medição do CA-43 seja feita sem limitação de rede e de CPU):
  - contador de 0 a 100 e barra com `transform: scaleX` de 0 a 1, juntos, em 0,6 s (`linear`, `animation-fill-mode: forwards`, de modo que termina em 100 e com a barra cheia);
  - saída: dissolução de `opacity` de 1 a 0 em 0,25 s, começando em 0,6 s (`animation-delay`), terminando com `visibility: hidden`. Total de 0,85 s, abaixo do 1 s de RF-43 e CA-43 (o protótipo mostra 0,9 s mais 0,4 s de dissolução; prevalece o requisito);
  - contador numérico em CSS: `@property --n { syntax: '<integer>'; inherits: false; initial-value: 0 }` e `@keyframes` que leva `--n` a 100. O texto sai de pseudoelemento com `counter-reset` alimentado por `--n`: três contadores para os dígitos (`c` centenas, `d` dezenas, `u` unidades) com `--c: round(down, calc(var(--n) / 100), 1)`, `--d: round(down, calc(mod(var(--n), 100) / 10), 1)` e `--u: mod(var(--n), 10)`, e `content: counter(c) counter(d) counter(u) " / 100"`, o que dá os três dígitos (`068 / 100`). Equivalente suportado vale (por exemplo, `counter-set` em `@keyframes` por degraus), desde que não dependa de JavaScript. Sem suporte a `@property`, o contador fica em `000` e a barra e a saída continuam funcionando; é degradação aceita;
  - JavaScript, só depois de hidratado: chama `concluirCarregamento()` ao fim da animação da barra (evento `animationend`, aos 0,6 s; se já passou, ao montar), o que marca `data-carregamento="fim"` e libera o título do Hero, e remove o elemento da tela ao fim da saída (`animationend` da saída, com limite de 400 ms de segurança). Não anima, não conta e não decide o tempo.
  Grava `sessionStorage['mm:carregamento'] = '1'` ao montar (ou pelo mesmo `<script>` embutido do item seguinte, o que vier primeiro).
- Mesma visita, páginas seguintes ou recarga: sem tela. Um `<script>` embutido logo antes do elemento, síncrono e de uma linha, lê a flag e, se existir, põe `data-carregamento="fim"` em `<html>`; o CSS esconde `.carregamento` quando `html[data-carregamento='fim']`. Isso evita o piscar e é a razão do `suppressHydrationWarning` no `<html>` (comum §2).
- Redução de movimento: o CSS esconde a tela desde o HTML (§1), sem contador, barra nem dissolução (a regra de §1 zera toda animação e transição, e a tela some com `display: none`); o componente, ao montar, chama `concluirCarregamento()` na hora e não anima nada (RF-45, CA-45).
- Sem JavaScript: `<noscript><style>.carregamento{display:none}</style></noscript>` esconde a tela; o conteúdo nunca depende dela (RF-46, CA-46). Como a saída é CSS, a tela some sozinha aos 0,85 s mesmo sem hidratação. Rede de segurança que continua: uma regra CSS esconde a tela depois de 4 s (`animation` com `visibility: hidden` ao fim, na mesma lista de `animation`), para o caso de a animação de saída não rodar, fora do caso de redução de movimento.
- A tela é `aria-hidden` e, enquanto visível, `inert`; ao sair não deixa elemento focável nem prende o foco.
- Funciona em qualquer página aberta primeiro (home ou caso, PT ou EN): o componente está nos dois layouts.
- Só `transform` e `opacity` são animados, mais a variável `--n` do contador, que muda só o texto de um pseudoelemento e não afeta layout.

## §6 Página de caso e rotas

Rotas e geração: comum §2 e §4. `src/app/(pt)/projetos/[slug]/page.tsx` e o de `en` fazem: `generateStaticParams` com `slugs` de `casos/index.ts`, `dynamicParams = false`, `generateMetadata` com `construirMetadadosCaso`, e renderizam `<PaginaCaso caso={buscarCaso(slug)} idioma />`.

`PaginaCaso({ caso, idioma })` (`src/components/caso/PaginaCaso.tsx`, servidor; filhos cliente onde preciso) monta `<main id="conteudo">` com blocos em tons alternados a partir do Topo escuro (escuro, claro, escuro, claro...), cada um `<section data-tom>`, e `<TomDaRolagem />`. Textos comuns ("Voltar aos projetos", "Galeria", "Arquitetura", "Stack", "Repositório", "Ver no GitHub") vêm de `textosCaso`; textos do caso, do `Caso`.

| Bloco | Conteúdo | Observações |
|---|---|---|
| Topo (escuro) | link "Voltar aos projetos", rótulo `rotulo`, `h1` com o nome, resumo, print do topo em `Moldura` (`caso.moldura`) | print de arquivo ou `EspacoReservado`; envolto por `AberturaDoCaso` (§8). TeamUp: `inicio-rh-vagas-desktop.png` (a mesma página inicial do bloco Projetos) em notebook, com `proporcao` do próprio arquivo (§3), (RF-56). Patrimonial e Gastos: espaço reservado "Print da página inicial ... : a enviar" (Gastos em moldura de celular grande, cortada pela borda inferior). |
| Problema e construção (claro) | `problema` e `construido` | para o Patrimonial, `construido.subsecoes` mostra as fases com seus rótulos, números só na fase 1 |
| Por que é difícil e decisões (escuro) | `dificil` e `decisoes` | listas de filete em `t-corpo-m` com rótulo mono |
| Galeria (claro) | `galeria` | cada item em `Moldura` do tipo dele, imagem real com `alt` (TeamUp: quatro prints de quatro arquivos distintos, `login-desktop`, `rh-vagas-desktop`, `candidato-curriculo-desktop` e `candidato-vaga-mobile`, nenhum igual ao do topo) ou `EspacoReservado` |
| Arquitetura (escuro) | só com `caso.diagrama`: `DiagramaArquiteturaTeamUp` (§9), que traz a legenda "Arquitetura do TeamUp" | sem `img` (CA-58). O frame do protótipo ainda mostra um espaço reservado para a imagem; vale o requisito (componente desenhado). |
| Stack e repositório (tom alternado) | `stack` em lista de filete; se `repositorio`, botão "Ver no GitHub" em nova aba; se `notaRepositorio`, a frase; link "Voltar aos projetos" | o único `href` externo do bloco e da página (fora cabeçalho e rodapé) é o do repositório (RF-59, RF-70); o Patrimonial não tem botão nem link (RF-65) |

Detalhes:
- "Voltar aos projetos" é `Link` para `rotaDoIdioma(idioma, '/#projetos')` (CA-60), no Topo e no último bloco.
- Hierarquia: `h1` nome; `h2` por seção (`SecaoTexto.titulo`); `h3` nas subseções e itens.
- O conteúdo de Gestão de Gastos segue o RF-68 (sem ferramenta de migração Python na lista de stack nem em "Esquema versionado"), mesmo que o protótipo no Figma ainda a mostre.
- Contagem de imagens por arquivo distinto, não por elemento: a página do TeamUp carrega 5 arquivos de imagem distintos, cada um em um só `img` (o topo e os quatro da galeria); o diagrama de arquitetura não tem `img`. O bloco TeamUp do Projetos usa 2 arquivos distintos (§5.3).
- Patrimonial: fase 2 "em desenvolvimento", sem número da fase 1 e sem "em produção" (CA-63).
- O rodapé é o do layout raiz.

## §7 Tom do fundo e do cabeçalho na rolagem

- Cada bloco declara o seu tom com `data-tom="escuro|claro"` e a classe `tom-escuro` ou `tom-claro` (que redefine as variáveis semânticas e o fundo do bloco, §1). Ordem na página inicial: §5.8 (Hero escuro, Sobre claro, Projetos escuro, Como eu trabalho claro, O que vem escuro, Trajetória claro, Perguntas escuro, Contato claro, Rodapé escuro, RF-47). No caso: alternado a partir do Topo escuro (§6).
- Fundo: corte direto na fronteira entre blocos (permitido por RF-48); cada bloco pinta o próprio fundo, então a troca é a própria fronteira subindo com a rolagem, sem JavaScript.
- Cabeçalho: `src/components/movimento/TomDaRolagem.tsx` (cliente, sem props, não renderiza nada). Ao montar, e a cada `ScrollTrigger.refresh`, lê todos os `[data-tom]` do documento (inclui o rodapé do layout) e cria, para cada um, um `ScrollTrigger` com `start: () => 'top ' + linha()` e `end: () => 'bottom ' + linha()`, em que `linha()` é a borda inferior do `[data-cabecalho]` (`getBoundingClientRect().bottom`, cerca de 84 px no desktop e 68 no celular), `invalidateOnRefresh: true`. Quando um bloco passa a conter essa linha, grava `document.documentElement.dataset.tomCabecalho = <tom do bloco>`. Também aplica o tom do bloco que já contém a linha ao montar. A limpeza mata os triggers e volta o atributo a `escuro`.
- O cabeçalho só lê o atributo: `html[data-tom-cabecalho='claro']` troca `--cab-fundo`, `--cab-tinta` e `--cab-linha` (§1). Transição de cor de fundo, texto e botões em `--duracao-tom` (240 ms) com `--curva-tom`. O cabeçalho não tem botão de acento: os botões dele (idioma, currículo e menu) usam `--cab-tinta` em texto e borda e, no hover, invertem para fundo `--cab-tinta` com texto `--cab-fundo`. Contraste do texto do cabeçalho com o próprio fundo de pelo menos 4,5:1 nos dois tons (CA-49).
- Redução de movimento: `--duracao-tom` vale 0 (§1); a troca continua a ocorrer, de forma instantânea (RF-50, CA-50). `TomDaRolagem` não depende de Lenis.
- Quem monta: `PaginaInicial` e `PaginaCaso`. O atributo inicial é `escuro` (Hero e Topo do caso são escuros), então não há troca antes da hidratação.

## §8 Transição Início para caso

Contrato de `src/lib/transicaoCaso.ts`:

```
RetanguloPrint = { x: number; y: number; largura: number; altura: number }   // px da janela
guardarRetangulo(slug: string, elemento: Element): void
lerRetangulo(slug: string): RetanguloPrint | null
limparRetangulo(): void
VALIDADE_MS = 10000
```

- `guardarRetangulo` lê `elemento.getBoundingClientRect()` e grava em `sessionStorage['mm:transicao-caso']` o objeto `{ slug, retangulo, larguraJanela, alturaJanela, criadoEm }`. Tudo em `try/catch`: sem `sessionStorage`, não faz nada. Quem chama (Projetos, §5.3) só o faz em clique primário sem tecla modificadora, para que "abrir em nova aba" não deixe um registro órfão.
- `lerRetangulo` consome: remove o registro e devolve o retângulo só se o slug confere, `criadoEm` tem menos de `VALIDADE_MS`, a janela tem a mesma largura e altura (diferença de até 1 px) e o retângulo tem tamanho. Qualquer outro caso devolve `null`. Ler duas vezes devolve `null` na segunda.
- `limparRetangulo` remove o registro.
- Nenhum texto visível.

`src/components/caso/AberturaDoCaso.tsx` (cliente): `AberturaDoCaso({ slug, children })` envolve o conteúdo da página de caso. `PaginaCaso` marca a moldura do print do topo com `data-print-alvo` e cada outro bloco e o texto do topo com `data-abertura-resto`.
- Em `useLayoutEffect` (antes de pintar numa navegação do cliente): lê `lerRetangulo(slug)` uma vez e guarda em `useRef` (assim a segunda execução do efeito em desenvolvimento não perde o valor). Se não há retângulo (acesso direto, recarga, vindo de busca ou link externo, retorno pelo botão voltar, registro vencido) ou há redução de movimento: não faz nada; a página já está no estado final, sem animação (RF-52, RF-53, CA-52, CA-53).
- Com retângulo, antes de medir qualquer coisa: leva a rolagem ao topo de forma imediata, com `irAoTopo()` do contexto de movimento (§2), que faz `window.scrollTo(0, 0)` e, se o Lenis existe, `lenis.scrollTo(0, { immediate: true, force: true })`. Motivo: o clique parte de Projetos, bem abaixo do topo; o roteador do Next só leva a rolagem da página nova ao topo depois dos efeitos de layout dos componentes filhos (o efeito deste componente roda antes), e o Lenis guarda a própria posição. Sem isso o destino seria medido com a rolagem antiga, a transformação de origem sairia errada e o CA-51 (diferença menor que 2 px) falharia no uso normal. Alternativa equivalente aceita: medir o destino em coordenadas de documento (`getBoundingClientRect()` somado a `scrollY`) com `scrollY` zerado; a escolhida é a primeira, por ser a que deixa a página no topo quando a animação começa.
- Em seguida: mede o destino (`[data-print-alvo].getBoundingClientRect()` já no estado final e com a rolagem no topo; no TeamUp, a moldura do topo com `inicio-rh-vagas-desktop.png`, o mesmo arquivo e a mesma `proporcao` do print do Projetos, então a transição termina no print desktop novo e a escala é uniforme), define a origem como a transformação que leva o destino ao retângulo guardado (`translate` e `scaleX`/`scaleY`, `transform-origin` no canto superior esquerdo), `z-index` acima do conteúdo e abaixo do cabeçalho, `pausarRolagem()`, e anima a transformação até a identidade (cerca de 0,85 s, `expo.out`), ao mesmo tempo em que `[data-abertura-resto]` sobe de `opacity: 0` a 1 (0,5 s, atraso de 0,35 s). No fim: remove a transformação (`clearProps`), `retomarRolagem()`, e o retângulo do print coincide com o do topo (diferença menor que 2 px, CA-51; total abaixo de 1,5 s).
- O conteúdo do caso continua no DOM e legível durante a animação (só `opacity` e `transform`; sem `display`, sem `inert`); o foco de teclado funciona.
- Funciona igual com `EspacoReservado` no lugar do print (RF-54): o alvo é a moldura, que existe nos dois lugares.
- A navegação é um `Link` comum: sem o JavaScript da transição, o clique ou Enter abre a página normalmente (RF-55, CA-55).
- Só `transform` e `opacity`. A limpeza do efeito reverte o contexto do GSAP e chama `retomarRolagem()`.
- Critério técnico da abertura do caso: além dos casos acima, teste com Projetos rolado até o fim (a janela rolada ao máximo antes do clique): o retângulo final coincide com o do topo em até 2 px (CA-51), a rolagem termina no topo e `retomarRolagem()` libera a rolagem.
- Para a escala ser uniforme, a moldura do print no Projetos e a do topo do caso são do mesmo `tipo` de `Moldura` e recebem a mesma `proporcao` (§3). O topo pode cortar a moldura com a borda inferior da janela por contêiner com `overflow: clip`; o retângulo medido é o da própria moldura, sem corte.
- A transição de volta (do caso para o Início) não existe: o link "Voltar aos projetos" é navegação comum.

## §9 Diagramas desenhados

Quatro SVG em React, sem `img`, sem arquivo de imagem, sem biblioteca, sem animação própria (quem anima é a seção que os usa). Referência visual no Figma (componentes da página Biblioteca, arquivo `iEyITi2FsR3h4uPKCtOnjh`): Diagrama arquitetura TeamUp `46:1656`, Ilustração UML de casos de uso (etapa 01) `47:1718`, de sequência com testes e CI (etapa 03) `48:1621` e de implantação em VPS (etapa 04) `49:1621`. Rótulos, legendas e descrições acessíveis: fixados na subseção "Textos dos diagramas", abaixo, conferidos com o RF-57 e o repositório público do TeamUp. Nada de número ou componente que essas fontes não tragam.

Componentes:

| Componente | Arquivo | Props | Devolve |
|---|---|---|---|
| `DiagramaArquiteturaTeamUp` | `components/diagramas/DiagramaArquiteturaTeamUp.tsx` | `{ idioma: Idioma; className?: string }` | `<figure>` com o SVG e `<figcaption>` "Arquitetura do TeamUp" |

Conteúdo (`conteudo/diagramas/arquitetura-teamup.ts`): por diagrama, `titulo`, `legenda`, `descricao` (PT e EN, mais de 30 caracteres, citando componentes e relações) e os rótulos internos, em duas versões, `desktop` e `celular` (o celular encurta rótulos e, na sequência, junta GitHub e GitHub Actions em três participantes).

Contrato de desenho:
- `<svg role="img" aria-labelledby="<id>-t <id>-d">` com `<title id>` e `<desc id>` (ids por `useId()`); título e descrição de `conteudo/` (CA-26, CA-90).
- Duas variantes no DOM, alternadas por classe (`hidden lg:block` e `lg:hidden`), cada uma com o seu `viewBox`: desktop `0 0 560 480`, celular `0 0 320 330`. Largura de 100% do contêiner, altura automática, legível em 360 px. A variante oculta (`display: none`) sai da árvore de acessibilidade.
- Cores só por variáveis do tema, para funcionar nos dois tons: caixas com `fill: var(--cor-superficie)` e `stroke: var(--cor-linha-forte)`, painel com `stroke: var(--cor-linha)`, relações e setas em `var(--cor-tinta-esmaecida)` (setas de mensagem em `currentColor`), caixa principal com traço de 2 px em `currentColor`. Nenhum acento (destaque sobre claro dá 1,01:1) e nenhuma cor fixa.
- Texto do SVG: Geist Medium 14/18 (celular 12/16, caixas pequenas 11/14) para nomes e Geist Mono 11/14 para subtítulos de caixa, rótulos de seta e atores; título do diagrama em `rotulo-s`.
- Cada diagrama mostra os elementos nomeados em "Textos dos diagramas": casos de uso (atores Candidato, RH e Sistema de IA, casos e a relação include da triagem); arquitetura (portal do candidato e painel do RH em React, API em Java 21 e Spring Boot, banco MySQL, armazenamento de arquivos, serviço de IA via OpenRouter, serviço de notificação em tempo real, HTTPS); sequência (desenvolvedor, GitHub, GitHub Actions, testes JUnit 5, Mockito e MockMvc, mensagens e retorno do status); implantação (navegador, VPS própria com Linux, Nginx servindo o front-end React e repassando `/api`, API REST em Java 21 e Spring Boot, repositório que atualiza a VPS por `git pull`). A implantação não cita Docker (o TeamUp não o usa), nem serviço de sistema, nem banco local sem acesso externo: o repositório público não sustenta esses dois detalhes, e só se mostra o que o RF-57 e a documentação pública do TeamUp sustentam (Nginx e `git pull`). O componente `49:1621` do Figma ainda pode mostrar a caixa do MySQL e o rótulo de serviço de sistema: vale este texto.
- Uso: seção Arquitetura do caso TeamUp (§6, `diagrama: 'arquitetura-teamup'`). Como eu trabalho (§5.4) não usa estes diagramas: desenha os painéis com `ProcessVisuals`. A seção Arquitetura do caso não teve rodada no Figma (o frame ainda mostra um espaço reservado): vale o requisito, com o desenho e os textos do mesmo diagrama da Biblioteca.

### Textos dos diagramas

Legendas e descrições acessíveis (`legenda` é o `<figcaption>`; `descricao` é o `<desc>`):

| Etapa | Legenda PT | Legenda EN | Descrição acessível PT | Descrição acessível EN |
|---|---|---|---|---|
| 01 | Casos de uso do TeamUp | TeamUp use cases | Diagrama de casos de uso do TeamUp: o Candidato faz login, cadastra currículo, visualiza vagas, acompanha o processo, envia documentos e se candidata a uma vaga; o RH faz login, gerencia vagas, visualiza inscritos, atualiza o andamento e pede a triagem assistida por IA, que a candidatura inclui; o sistema de IA participa da triagem. | Use case diagram of TeamUp: the Candidate logs in, registers a résumé, views openings, tracks the process, sends documents and applies to an opening; HR logs in, manages openings, views applicants, updates progress and requests the AI-assisted screening, which an application includes; the AI system takes part in the screening. |
| 02 | Arquitetura do TeamUp | TeamUp architecture | Diagrama de arquitetura do TeamUp: o Portal do Candidato e o Painel do RH, feitos em React, se comunicam por HTTPS com a API de back-end, em Java 21 e Spring Boot, que usa o banco de dados MySQL, o armazenamento de arquivos, o serviço de IA via OpenRouter e o serviço de notificação em tempo real. | TeamUp architecture diagram: the Candidate portal and the HR dashboard, built in React, talk over HTTPS to the back-end API, in Java 21 and Spring Boot, which uses the MySQL database, file storage, the AI service through OpenRouter and the real-time notification service. |
| 03 | Testes e CI do TeamUp | TeamUp tests and CI | Diagrama de sequência da construção do TeamUp: o desenvolvedor envia um push ou pull request na main para o GitHub, que dispara a execução no GitHub Actions; ele roda o build e os testes (JUnit 5, Mockito, MockMvc), recebe o resultado e devolve o status da execução, que aparece na alteração. | Sequence diagram of the TeamUp build: the developer pushes or opens a pull request on main on GitHub, which triggers the run on GitHub Actions; it runs the build and tests (JUnit 5, Mockito, MockMvc), receives the result and returns the run status, shown on the change. |
| 04 | Implantação do TeamUp | TeamUp deployment | Diagrama de implantação do TeamUp: o navegador acessa por HTTPS a VPS própria com Linux, que roda o Nginx (serve o front-end React e repassa /api) e a API REST em Java 21 e Spring Boot; o repositório no GitHub atualiza a VPS por git pull. | TeamUp deployment diagram: the browser reaches over HTTPS the own VPS running Linux, which runs Nginx (serves the React front end and forwards /api) and the REST API in Java 21 and Spring Boot; the GitHub repository updates the VPS with git pull. |

Rótulos dentro das ilustrações (PT | EN):
- Casos de uso: SISTEMA DE GERENCIAMENTO DE VAGAS | JOB MANAGEMENT SYSTEM; atores Candidato, RH, Sistema de IA | Candidate, HR, AI system; Realizar login | Log in; Cadastrar currículo | Register résumé; Visualizar vagas | View openings; Acompanhar processo | Track process; Enviar documentos | Send documents; Candidatar-se a vaga | Apply to an opening; Triagem assistida por IA | AI-assisted screening; Gerenciar vagas | Manage openings; Visualizar inscritos | View applicants; Atualizar andamento | Update progress; «include» | «include». Nomes como na figura do repositório público do TeamUp.
- Arquitetura: ARQUITETURA WEB BASEADA EM APIS | API-BASED WEB ARCHITECTURE; Portal do Candidato | Candidate portal; Painel do RH | HR dashboard; API / Back-end | API / Back end; Banco de dados | Database; Armazenamento de arquivos | File storage; Serviço de IA | AI service; Serviço de notificação | Notification service; React, MySQL, OpenRouter e Java 21 · Spring Boot iguais nos dois; Tempo real | Real time; HTTPS. Componentes e relações como na figura de arquitetura simplificada do repositório público; os rótulos de tecnologia vêm do RF-57.
- Sequência: SEQUÊNCIA · CONSTRUÇÃO COM TESTES E CI (celular: SEQUÊNCIA · TESTES E CI) | SEQUENCE · BUILD WITH TESTS AND CI (SEQUENCE · TESTS AND CI); Desenvolvedor | Developer; GitHub (repositório) | GitHub (repository); GitHub Actions (CI); Testes (JUnit 5 · Mockito · MockMvc) | Tests; push ou pull request na main | push or pull request on main; dispara a execução | triggers the run; build e testes | build and tests; resultado | result; status da execução | run status; status na alteração | status on the change. Fato: o GitHub Actions roda a suíte a cada push ou pull request na main que altere o backend (README do repositório público).
- Implantação: IMPLANTAÇÃO · VPS PRÓPRIA | DEPLOYMENT · OWN VPS; Navegador | Browser; Repositório (GitHub) | Repository (GitHub); VPS · LINUX; Nginx: serve o front-end React e repassa /api (celular: front-end e /api) | serves the React front end and forwards /api (front end and /api); API REST: Java 21 · Spring Boot; HTTPS; git pull; /api. Sem caixa de banco de dados e sem rótulo de serviço de sistema (ver acima).
