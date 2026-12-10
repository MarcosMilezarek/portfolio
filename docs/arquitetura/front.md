# Arquitetura do front

Só o que é de interface. Versões, pastas, rotas, tipos de conteúdo, export estático, publicação, metadados e regras gerais de acessibilidade estão em `comum.md`; aqui se cita a seção em vez de repetir.

Fontes visuais:
- O protótipo no Figma (arquivo `iEyITi2FsR3h4uPKCtOnjh`) é a referência de layout, medidas e estilo; a ficha do protótipo traz tokens, textos PT e EN e destinos.
- Quatro áreas ficaram sem rodada no Figma depois dos ajustes de decisão: WhatsApp no menu, no Contato e no rodapé; Trajetória em dois grupos; O que vem em cada sistema sem a ferramenta de migração Python; seção Arquitetura do caso TeamUp. Nelas a fonte é `docs/requisitos.md` (versão 2) e o código segue o estilo dos frames vizinhos (mesmos tokens, mesma escala, mesmos componentes). Onde a ficha ainda traz o texto antigo, vale o requisito.

## §1 Tema

Tokens em `src/app/globals.css`, ligados ao Tailwind por `@theme inline`. Valores vêm da ficha do protótipo (seção Tokens).

Cores, por tom. As variáveis semânticas mudam de valor conforme a classe do bloco (`.tom-escuro` é o padrão em `:root`; `.tom-claro` as sobrescreve). Todo componente usa só as variáveis semânticas e herda o tom do bloco onde está.

| Variável | Escuro | Claro | Classe Tailwind |
|---|---|---|---|
| `--cor-fundo` | `#121213` | `#EDEDEA` | `bg-fundo` |
| `--cor-superficie` | `#1C1C1E` | `#E2E2DE` | `bg-superficie` |
| `--cor-linha` | `#2A2A2D` | `#C9C9C4` | `border-linha` |
| `--cor-linha-forte` | `#4A4A4E` | `#8E8E89` | `border-linha-forte` |
| `--cor-tinta` | `#F3F3EF` | `#121213` | `text-tinta` |
| `--cor-tinta-esmaecida` | `#9C9C9A` | `#5A5A5E` | `text-esmaecida` |
| `--cor-acento` | `#18A957` (igual nos dois) | | `bg-acento` |
| `--cor-sobre-acento` | `#0B140E` (igual nos dois) | | `text-sobre-acento` |

O acento é o verde-sinal dos frames aprovados; trocar é mudar uma variável. Uso: fundo de botão principal (texto `--cor-sobre-acento`) e marcador do item em foco só sobre fundo escuro. Sobre fundo claro nunca marcador no acento (2,6:1); marcadores nos blocos claros usam `--cor-tinta`.

Cabeçalho (lido por §7): `--cab-fundo`, `--cab-tinta`, `--cab-linha` valem, por padrão, os valores do tom escuro; `html[data-tom-cabecalho='claro']` os troca pelos do tom claro. Duração e curva: `--duracao-tom: 240ms`, `--curva-tom: cubic-bezier(0.16, 1, 0.3, 1)`.

Outros: raios `0` e `2px` (`rounded-none`, `rounded-sm`); borda fina de 1 px; sem sombra em repouso. Espaçamentos: a lista do protótipo (0, 2, 4, 8, 12, 16, 20, 24, 32, 40, 48, 56, 64, 80, 96, 128) é a escala padrão do Tailwind (múltiplos de 4, mais `0.5` para 2), então não se redefine. Grade: margens laterais `px-5` (celular) e `px-16` (a partir de `lg`), vão `gap-4` e `gap-6`; conteúdo até 1440 px de largura, centralizado.

Breakpoints: base é celular (360); `md` 768; `lg` 1024 é onde o layout vira o de desktop (1440 é a largura de projeto). Não há frame em largura intermediária: entre 768 e 1023 vale o layout de celular com mais folga.

Fontes (`src/app/fontes.ts`, via `next/font/google`, `display: 'swap'`, subconjunto `latin`):
- `montserrat`: variável `--font-montserrat`, pesos 400, 500 e 600. Títulos e corpo.
- `jetbrainsMono`: variável `--font-jetbrains`, peso 400 (e 500 se um frame pedir). Rótulos, contador, faixa e MENU.
- `@theme inline` liga `--font-sans` e `--font-mono` a elas. Nenhuma outra família; nenhum resquício de Geist.

Escala tipográfica: utilitários semânticos (`@utility` no CSS), cada um com tamanho, entrelinha, peso e espaçamento de letras, e já com a versão de celular abaixo de `lg`. Evita repetir par de classes em cada componente.

| Utilitário | Desktop | Celular | Peso | Letras |
|---|---|---|---|---|
| `t-hero` | 96/92 | 44/44 | 500 | -3% |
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
| `t-logo` | 22, SemiBold 600 | igual | 600 | -4% |

`rotulo` é a classe do rótulo mono `[TIPO] / [SETOR]`: JetBrains Mono, caixa alta, cor `text-esmaecida` por padrão (variante com tinta cheia por `text-tinta`). Ajuste fino de uma seção (tamanho que o frame mostra diferente) segue o frame.

Regras gerais em `globals.css`:
- foco visível global e `scrollbar-gutter: stable` em `html`;
- regras do Lenis (`.lenis`, `.lenis-smooth`, `.lenis-stopped`, `[data-lenis-prevent]`) escritas à mão, sem importar CSS do pacote;
- `@media (prefers-reduced-motion: reduce)`: `scroll-behavior: auto`, `--duracao-tom: 0ms`, `animation: none` e `transition: none` em todos os elementos, e `.carregamento { display: none }`.

## §2 Movimento

### Provedor

`src/components/movimento/ProvedorMovimento.tsx` (cliente) envolve cabeçalho, página e rodapé nos dois layouts raiz.

- Registra os plugins uma vez (`registrarPlugins()`): `ScrollTrigger` e `SplitText`, de `gsap`.
- Sem redução de movimento: cria `new Lenis({ lerp: 0.1, autoRaf: false })`, liga `lenis.on('scroll', ScrollTrigger.update)`, `gsap.ticker.add((t) => lenis.raf(t * 1000))` e `gsap.ticker.lagSmoothing(0)`. A limpeza remove o ticker e chama `lenis.destroy()`. Com redução: Lenis não é criado e a rolagem é a nativa.
- A cada troca de rota (`usePathname`) e depois de `document.fonts.ready`: `ScrollTrigger.refresh()`.
- Revelação por atributo: depois da montagem e a cada troca de rota, procura `[data-revelar]` e aplica `revelarPorLinha` em cada um (valor vazio ou `rolagem`: dispara ao entrar na tela; `carregamento`: espera o sinal abaixo). Assim seções que são componentes de servidor só põem o atributo em seus títulos; não ganham arquivo cliente. A limpeza desfaz tudo.
- Expõe por contexto `useMovimento(): { pausarRolagem(): void; retomarRolagem(): void }`. `pausarRolagem` chama `lenis?.stop()` e põe `overflow: hidden` em `html`; `retomarRolagem` desfaz. Usado pelo menu (RF-04) e pela abertura do caso (§8). Funciona com e sem Lenis.
- Âncoras da página (`#contato`): comportamento nativo do `Link`; o Lenis acompanha porque rola sobre o `scrollTop` real. Se a revisão achar o salto seco, liga-se a opção de âncoras do Lenis; não se cria função própria.

### Utilitários (`src/lib/movimento.ts`)

| Nome | Assinatura | Comportamento |
|---|---|---|
| `registrarPlugins` | `() => void` | idempotente |
| `movimentoReduzido` | `() => boolean` | lê `matchMedia`; `false` fora do navegador |
| `useMovimentoReduzido` | `() => boolean` | `useSyncExternalStore`; no servidor devolve `false` |
| `revelarPorLinha` | `(el: HTMLElement, opcoes?: { gatilho?: 'rolagem' \| 'carregamento'; atraso?: number }) => () => void` | divide o texto em linhas (`SplitText`, tipo `lines`, máscara por linha, refazendo ao redimensionar e ao carregar a fonte) e sobe cada linha com `transform` e `opacity` (cerca de 0,9 s, `expo.out`, escalonadas). Com redução: não faz nada e devolve função vazia. Devolve a limpeza, que reverte a divisão. |
| `animarContador` | `(el: HTMLElement, opcoes: { de: number; ate: number; duracao: number; formato?: (n: number) => string; aoTerminar?: () => void }) => () => void` | atualiza o texto do elemento de `de` a `ate`. Usado só pelo Carregamento. Com redução: escreve o valor final de uma vez. |
| `focoPorRolagem` | `(opcoes: { secao: HTMLElement; quantidade: number; aoMudar: (indice: number, progresso: number) => void }) => () => void` | um `ScrollTrigger` de `top top` a `bottom bottom` da seção; chama `aoMudar` a cada atualização com o índice (0 a `quantidade - 1`, `floor(progresso * quantidade)` limitado) e o progresso (0 a 1). Com redução: não cria nada. |
| `concluirCarregamento` | `() => void` | marca `document.documentElement.dataset.carregamento = 'fim'` e dispara o evento `carregamento:fim` |
| `carregamentoConcluido` | `() => boolean` | lê o mesmo atributo |
| `aguardarCarregamento` | `(limiteMs?: number) => Promise<void>` | resolve quando o atributo vira `fim` ou depois de `limiteMs` (padrão 2500), o que vier primeiro; resolve já se o atributo existir |

Sinal de fim do carregamento: o Carregamento (§5.10) sempre termina marcando `data-carregamento="fim"` em `<html>`: no começo da dissolução, na primeira visita; imediatamente, se já foi visto na sessão ou se há redução de movimento. A animação de entrada do título do Hero (`data-revelar="carregamento"`) chama `aguardarCarregamento()` e só então roda. O limite impede que uma falha no Carregamento deixe o título parado.

Regras:
- Toda criação de animação passa por `gsap.context()` dentro de `useEffect` (ou `useLayoutEffect` quando precisa medir antes de pintar) e devolve `ctx.revert()`.
- Só `transform` e `opacity` (comum §7).
- Hooks que usam estas funções são componentes cliente (`'use client'`).

## §3 Componentes comuns

### `Botao` (`src/components/comum/Botao.tsx`)

Retângulo reto (raio 0). Variantes do protótipo (componente Botão, `2:38`):

| Prop | Tipo | Padrão | Notas |
|---|---|---|---|
| `variante` | `'principal' \| 'secundario'` | `'principal'` | principal: fundo `--cor-acento`, texto `--cor-sobre-acento`, com quadrado "+" acoplado; secundário: contorno de 1 px em `--cor-tinta`, texto `--cor-tinta` |
| `tamanho` | `'padrao' \| 'compacto'` | `'padrao'` | altura 48 ou 44 |
| `quadrado` | `boolean` | `true` no principal, `false` no secundário | quadrado "+" desenhado em SVG |
| `href` | `string` | | interno (`/...`) usa `next/link`; `mailto:`, `https:` e `wa.me` usam `<a>`; externo abre em nova aba com `rel="noopener noreferrer"` |
| `externo` | `boolean` | deduzido do `href` | |
| `download` | `boolean` | `false` | |
| `onClick` | função | | sem `href` renderiza `<button type="button">` |
| `children` | `ReactNode` | | texto vem de `conteudo/`, nunca fixo no componente |
| `className`, `aria-label` | | | |

No celular, o botão compacto do cabeçalho perde o quadrado "+" (a unidade do cabeçalho passa `quadrado={false}` abaixo de `lg`, por classe).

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
| `children` | `ReactNode` | imagem ou `EspacoReservado` dentro da tela |
| `className` | `string?` | |

Desenha a moldura em CSS (bordas com `--cor-linha-forte`, tela em `--cor-superficie`), com a proporção externa fixa: notebook 860/552, celular 260/540. A largura é da coluna que a contém; a altura sai da proporção. Exporta `PROPORCAO_MOLDURA`. Como a moldura do Projetos e a do topo do caso têm a mesma proporção, a expansão do §8 usa escala uniforme. Aceita `data-print-alvo` por atributo (repassa props de `div`).

## §4 Cabeçalho, menu e rodapé

### Cabeçalho (`src/components/layout/Cabecalho.tsx`, cliente, prop `idioma`)

- `<header data-cabecalho>` fixo e flutuante, na posição e medidas do componente do protótipo (`2:131`, desktop 1392 por 64, celular 336 por 56). Cores só por `--cab-*` (§1 e §7). Contém, nesta ordem: logo MM (link para `rotaDoIdioma(idioma, '/')`, nome acessível vindo de `navegacao.ts`); botão MENU (`aria-expanded`, `aria-controls="menu"`, `aria-haspopup="dialog"`; no celular sem ícone); alternador PT/EN; botão compacto "Vamos conversar" (EN "Let's talk").
- "Vamos conversar" é `Link` para `rotaDoIdioma(idioma, '/#contato')`: na home rola ao Contato (CA-05), no caso navega à home do idioma ancorada (RF-05).
- Alternador PT/EN: componente `AlternadorIdioma` exportado deste arquivo e reaproveitado pelo rodapé. `<nav aria-label>` com dois `Link`: cada um com `lang`, `hreflang` e `href = caminhoEquivalente(usePathname(), destino)`; o do idioma atual leva `aria-current="page"`.
- Sem escassez fabricada: nada de contagem, prazo ou urgência (RF-06). Todos os textos vêm de `navegacao.ts`.
- Guarda o estado `menuAberto`, o botão MENU por `ref` (para devolver o foco) e renderiza `MenuTelaCheia`.

### Menu (`src/components/layout/MenuTelaCheia.tsx`, cliente)

Props: `{ idioma: Idioma; aoFechar: () => void }`. Montado só enquanto aberto.
- Painel em tela cheia, `role="dialog"`, `aria-modal="true"`, `id="menu"`, `aria-label`, tom escuro (`.tom-escuro`), acima do cabeçalho. Repete a barra superior do protótipo: logo MM, alternador PT/EN, botão "Fechar" (secundário, com X desenhado).
- Itens de navegação (Início, Projetos, Sobre, Contato) em `t-display-l` com seta desenhada; cada um é `Link` para `rotaDoIdioma(idioma, '/#' + ancora)` (Início sem âncora) e fecha o painel ao ativar (CA-03). À direita (celular: abaixo): e-mail, WhatsApp, LinkedIn, GitHub (de `contatos`, texto visível = `textoVisivel`) e "Disponível para vagas e freelas" com marcador no acento, o único do painel.
- Teclado e foco (RF-04): ao abrir, chama `pausarRolagem()` e move o foco para "Fechar"; um `keydown` no painel prende Tab e Shift+Tab nos controles do painel e fecha com Esc; o resto da página (`#conteudo`, rodapé) recebe `inert` enquanto aberto; ao fechar, `retomarRolagem()`, remove o `inert` e devolve o foco ao botão MENU (CA-04).
- Entrada por dissolução de `opacity` (cerca de 200 ms) aplicada no quadro seguinte; saída sem animação. Com redução de movimento, sem dissolução.

Textos de `navegacao.ts` (PT, EN): Início, Projetos, Sobre, Contato (Home, Projects, About, Contact); Fechar (Close); Menu; Vamos conversar (Let's talk); Disponível para vagas e freelas (Available for jobs and freelance work); e-mail, LinkedIn, GitHub e "WhatsApp". Nenhum texto, `aria-label`, `alt` ou `title` contém o número do WhatsApp (CA-03). O WhatsApp abre em nova aba com `rel="noopener noreferrer"`. O menu não passou por rodada no Figma depois do acréscimo do WhatsApp: segue o requisito e o estilo das linhas de contato vizinhas.

### Rodapé (`src/components/layout/Rodape.tsx`)

- `<footer data-tom="escuro" class="tom-escuro">`, fora do `<main>`, no layout raiz, depois da página.
- Três colunas (celular: pilha): Navegação (os mesmos itens de `navegacao.ts`), Contato (e-mail, WhatsApp, LinkedIn, GitHub, mesmos rótulos e destinos do menu; o WhatsApp não foi redesenhado no Figma, segue o estilo das linhas vizinhas), Idioma (`AlternadorIdioma`, alvos de 44 px). Linha de crédito "© 2026 Marcos Milezarek · Erechim/RS" (EN: "Erechim, Brazil"). Sem formulário, campo, newsletter nem número escrito (RF-42, CA-42).
- "Milezarek" em Montserrat Medium, letras -4%, tamanho `clamp(70px, 20vw, 288px)`, texto real (nome acessível, CA-41), dentro de um contêiner com `overflow: clip` e altura de cerca de três quartos da linha, de modo que a parte de baixo das letras é cortada pela borda inferior da janela. É exceção deliberada ao teto de Display; o corte não gera rolagem horizontal (CA-83).
- Textos próprios em `conteudo/rodape.ts`; links e contatos importados de `navegacao.ts`.

## §5 Página inicial

Convenções de todas as seções (`src/components/inicio/*.tsx`):
- Prop `idioma: Idioma`; texto de `conteudo/inicio/<secao>.ts` com `traduzir`. Componente de servidor, salvo onde a seção diz que é cliente.
- Raiz: `<section id="<ancora>" data-tom="escuro|claro" className="tom-escuro|tom-claro bg-fundo text-tinta" aria-labelledby="titulo-<ancora>">`, com o título em `<h2 id="titulo-<ancora>" data-revelar>`. O tom de cada seção está no §7. O Hero usa `h1`.
- Sem cartão, ícone decorativo nem selo colorido; filete de 1 px (`border-linha`) separa linhas.
- Cada seção ocupa pelo menos a altura da janela quando o frame mostra isso; não há `overflow` diferente de `visible` ou `clip` em ancestral de elemento `sticky`.

### §5.1 Hero (`Hero.tsx`, `inicio/hero.ts`)

- Tom escuro, `id="inicio"`. Título `h1` (frase de D-006) com `data-revelar="carregamento"`, em `t-hero`, quatro linhas no desktop. Depois, na ordem do documento: linha de cargo e local; dois botões ("Entrar em contato" principal para `#contato`, "Ver projetos" secundário para `#projetos`); faixa inferior em mono com `Java · Spring Boot · React · MySQL · Python · Docker`, texto puro, sem ícones nem selos (RF-11). Sem cartão e sem legenda de crédito.
- Retrato de Ada à direita: `next/image` com `priority`, `ImagemArquivo` de `hero.ts` (`/imagens/ada-lovelace-recorte.png`, `largura`, `altura`), contêiner colado à borda direita da janela (sem margem lateral) e alinhado à base; no celular, 184 por 252 px até a faixa da stack. `alt` PT e EN com autor, data e domínio público (comum §8). `hero.ts` guarda também a procedência (URL, autor, data, licença) como dado, sem exibi-la.
- Sem animação própria além da revelação do título.

### §5.2 Sobre (`Sobre.tsx`, `inicio/sobre.ts`)

- Tom claro, `id="sobre"`, título "Sobre" (alvo do item Sobre do menu). Quatro tópicos, na ordem do RF-13, em `<ul>`: valor em `t-valor` e detalhes em `t-corpo-s` esmaecido, cada linha com filete. Textos exatos do RF-13; nada de "previsto"; nenhum número animado (RF-14 removido), então não há contador nesta seção.
- Foto: `EspacoReservado` "Foto do Marcos: a enviar" ou `next/image` quando `foto` for `ImagemArquivo`. Desktop: foto à esquerda (360 por 480) e lista à direita; celular: foto pequena ao lado do título e tópicos em coluna.

### §5.3 Projetos (`Projetos.tsx`, `useProjetoEmFoco.ts`, `inicio/projetos.ts`)

- Tom escuro, `id="projetos"`, cliente. Estrutura: coluna esquerda com título e índice de três miniaturas, presa com `position: sticky` (técnica escolhida em vez de `pin` do ScrollTrigger, que cria espaçador e quebra com Lenis e troca de rota); coluna direita com os três projetos em sequência. Celular: índice compacto no alto, print em moldura, legenda, e o início do próximo print aparecendo embaixo.
- `projetos.ts`: `destaques` (slug, rótulo `[TIPO] / [SETOR]`, nome, resumo, texto de "Ver caso", `moldura`, `print: ItemVisual`, `telaSobreposta?: ItemVisual`) e `secundarios` (nome, frase, URL do repositório). Guarda os slugs como texto; não importa de `casos/`.
- TeamUp: print = `/imagens/teamup/rh-vagas-desktop.png` em `Moldura` de notebook, com `candidato-vaga-mobile.png` em `Moldura` de celular sobreposta ao canto inferior direito (alt PT e EN que descrevem a tela). Patrimonial: `EspacoReservado` "Print da página inicial do Inventário Patrimonial: a enviar" em notebook. Gastos: "Print da página inicial da Gestão de Gastos: a enviar" em celular. Exatamente dois espaços reservados no bloco (CA-20).
- O print inteiro é um `Link` para `rotaDoIdioma(idioma, '/projetos/<slug>/')` com `aria-label` "Ver caso: <nome>" (RF-21), e há também o link visível "Ver caso". A moldura de notebook do print leva `data-print-alvo` (§8).
- `useProjetoEmFoco(quantidade: number): { emFoco: number; registrar: (i: number) => (el: HTMLElement | null) => void }`: `IntersectionObserver` com `rootMargin: '-50% 0px -50% 0px'` sobre os três blocos; o que cruza o meio da janela é o em foco. O índice marca o item com `aria-current="true"` e o marcador no acento (único marcador no acento do bloco); os demais, em `text-esmaecida`. Com redução de movimento o marcador troca sem transição.
- Clique no print ou em "Ver caso": só em clique primário sem tecla modificadora, chama `guardarRetangulo(slug, molduraDoPrint)` (§8) e deixa a navegação seguir; nunca chama `preventDefault` e não impede Enter.
- Secundários: lista de exatamente dois itens (Otimização Windows e API de tarefas), cada um com uma frase e link só para o GitHub (`https://github.com/MarcosMilezarek/otimizacao-windows` e `.../to-do-list`), em nova aba. Nenhum link para demo nem para o repositório do Patrimonial (CA-23).

### §5.4 Como eu trabalho (`ComoTrabalho.tsx`, `useEtapaEmFoco.ts`, `inicio/como-trabalho.ts`)

- Tom claro, `id="como-trabalho"`, cliente. Lista ordenada `<ol>` das quatro etapas (números e títulos exatos do RF-24). Cada `<li>` contém o texto da etapa e um `<figure>` com a ilustração dela (`IlustracaoEtapa`, §9, que já traz a legenda). Não há `img` na seção.
- Um só DOM para todos os modos; a apresentação muda por atributos:
  - base (sem JavaScript, ou redução de movimento): as quatro etapas em tinta cheia, cada ilustração visível sob a sua etapa, trilho preenchido, marcadores cheios. É também o HTML estático.
  - `data-animado="sim"` na raiz (posto pelo hook depois de montar, apenas sem redução): o contêiner interno fica `sticky` com altura de `100svh` dentro de uma seção com altura de `4 * 100svh`; a lista fica à esquerda e as ilustrações se sobrepõem na coluna da direita (celular: abaixo da lista, área de 330 px de altura), só a da etapa em foco visível (`opacity` 1, `visibility: visible`; as outras `opacity: 0`, `visibility: hidden`, o que também as tira da leitura).
- `useEtapaEmFoco(quantidade: number): { secaoRef: RefObject<HTMLElement | null>; emFoco: number; animado: boolean }`: usa `focoPorRolagem` do §2, guarda `emFoco` em estado (poucas atualizações), grava `--trilho` (0 a 1, `(progresso * quantidade - 0.5) / (quantidade - 1)` limitado) na raiz com `style.setProperty` (sem render) e devolve `animado = !movimentoReduzido()` depois de montar.
- Etapa em foco: `aria-current="step"` e `data-foco="sim"` no `<li>`; número, título e marcador quadrado de 10 px em `--cor-tinta` cheios; as outras em `--cor-tinta-esmaecida` com marcador vazado (borda 1 px). Trilho: fio vertical de 1 px em `--cor-linha-forte` ligando os marcadores, mais uma camada de 2 px em `--cor-tinta` com `transform: scaleY(var(--trilho))` e `transform-origin: top`. Transições de `opacity` e `color` com `--duracao-tom`.
- Com redução de movimento: nenhum hook cria `ScrollTrigger`, `--trilho` fica 1, nenhuma transição (CA-25, CA-90).

### §5.5 O que vem em cada sistema (`OQueVem.tsx`, `inicio/o-que-vem.ts`)

Tom escuro, `id="o-que-vem"`, servidor. Grade 3 por 2 a partir de `lg`, 2 colunas em `md`, 1 coluna no celular; seis itens (testes, CI, migrações versionadas, segurança, deploy próprio, documentação), cada um com filete no topo, rótulo `rotulo` e uma frase em `t-corpo-l`. Textos do RF-27 e da tabela da ficha com a correção: a frase de migrações cita só Flyway (decisão D-017.3). Só tecnologias do RF-27 (CA-28). Esta seção não passou por rodada no Figma depois do ajuste; segue o requisito e o layout dos frames.

### §5.6 Trajetória (`Trajetoria.tsx`, `inicio/trajetoria.ts`)

Tom claro, `id="trajetoria"`, servidor. Dois grupos, cada um com título `h3` e `<ol>` própria, na ordem do RF-29: "Experiência profissional" (Técnico em Informática, Creral, jun/2024 a atual; Monitor de Informática, Instituto Mix, jun/2023 a jan/2024) e "Formação" (Análise e Desenvolvimento de Sistemas, IFRS Erechim, jan/2024 a dez/2026 (concluída); Técnico em Informática, IFRS, 2021 a 2023). Cada entrada: período em mono, cargo ou curso em `t-titulo-l`, instituição em `text-esmaecida`, marcador quadrado de 10 px (cheio na entrada atual, vazado nas demais) sobre um fio de 1 px por grupo. "atual" (EN "present") e "concluída" (EN "completed") aparecem no texto do período (RF-30). Nenhuma entrada usa "previsto". O frame do protótipo mostra a Trajetória em uma lista só; o agrupamento em dois vem do requisito, com o mesmo estilo de linha do tempo repetido em cada grupo.

### §5.7 Contato (`Contato.tsx`, `inicio/contato.ts`)

Tom claro, `id="contato"`, servidor.
- Título "Vamos conversar." (EN "Let's talk.") em `t-display-l` (celular: `t-display-m` ao lado da foto).
- Quatro linhas de contato com filete e seta desenhada, vindas de `contatos` em `navegacao.ts` (e-mail `mailto:`, WhatsApp, LinkedIn, GitHub), sem duplicar dado. O WhatsApp mostra o texto "WhatsApp"; o número só existe no `href` (CA-34, CA-39). Links externos em nova aba com `rel="noopener noreferrer"`.
- Botão principal no acento ("Escrever por e-mail" / "Send an email") com `href` `mailto:marcosmilezarek@gmail.com` (RF-35).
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
- Ícone de mais e menos desenhado em SVG: duas barras, a vertical com `transform: scaleY(0)` ao abrir.
- Abrir e fechar: técnica de linhas de grade (`grid-template-rows: 0fr` para `1fr`) com transição de `--duracao-tom`, e conteúdo fechado com `inert` e `visibility: hidden` para sair da leitura e do foco. Sem JavaScript o texto está no HTML (RF-46). Com redução de movimento: sem transição, troca direta.
- Marcador no acento só no item aberto (o único da seção). Cada item abre e fecha independentemente.

### §5.10 Carregamento (`layout/Carregamento.tsx`, `conteudo/carregamento.ts`)

- Cliente, montado nos dois layouts raiz antes do `ProvedorMovimento`. Renderiza no HTML estático: `<div class="carregamento" aria-hidden="true">` fixo, `z-index` acima do cabeçalho, fundo `--cor-fundo` escuro, monograma "MM" grande ao centro, contador mono (`068 / 100`) no canto inferior esquerdo e barra de progresso de 4 px no acento na borda inferior (único marcador no acento da tela). Rótulo acessível do monograma e do contador em `carregamento.ts` (PT e EN), usado só se o elemento for exposto.
- Primeira visita (sem a flag): o conteúdo da página fica coberto desde o primeiro quadro (a cobertura já está no HTML). Linha do tempo: contador de 0 a 100 em 0,5 s (`animarContador`, formato com três dígitos), barra com `transform: scaleX`, pausa de 0,1 s, `concluirCarregamento()` e dissolução de `opacity` em 0,25 s, depois `display: none`. Total de cerca de 0,85 s, abaixo do 1 s de RF-43 e CA-43 (o protótipo mostra 0,9 s mais 0,4 s de dissolução; prevalece o requisito). Grava `sessionStorage['mm:carregamento'] = '1'` ao iniciar.
- Mesma visita, páginas seguintes ou recarga: sem tela. Um `<script>` embutido logo antes do elemento, síncrono e de uma linha, lê a flag e, se existir, põe `data-carregamento="fim"` em `<html>`; o CSS esconde `.carregamento` quando `html[data-carregamento='fim']`. Isso evita o piscar e é a razão do `suppressHydrationWarning` no `<html>` (comum §2).
- Redução de movimento: o CSS esconde a tela desde o HTML (§1) e o componente, ao montar, chama `concluirCarregamento()` na hora e não anima nada (RF-45, CA-45).
- Sem JavaScript: `<noscript><style>.carregamento{display:none}</style></noscript>` esconde a tela; o conteúdo nunca depende dela (RF-46, CA-46). Contra falha do script depois da hidratação: uma regra CSS esconde a tela sozinha depois de 4 s (`animation` com `visibility: hidden` ao fim), fora do caso de redução de movimento.
- A tela é `aria-hidden` e, enquanto visível, `inert`; ao sair não deixa elemento focável nem prende o foco.
- Funciona em qualquer página aberta primeiro (home ou caso, PT ou EN): o componente está nos dois layouts.
- Só `transform` e `opacity` são animados.

## §6 Página de caso e rotas

Rotas e geração: comum §2 e §4. `src/app/(pt)/projetos/[slug]/page.tsx` e o de `en` fazem: `generateStaticParams` com `slugs` de `casos/index.ts`, `dynamicParams = false`, `generateMetadata` com `construirMetadadosCaso`, e renderizam `<PaginaCaso caso={buscarCaso(slug)} idioma />`.

`PaginaCaso({ caso, idioma })` (`src/components/caso/PaginaCaso.tsx`, servidor; filhos cliente onde preciso) monta `<main id="conteudo">` com blocos em tons alternados a partir do Topo escuro (escuro, claro, escuro, claro...), cada um `<section data-tom>`, e `<TomDaRolagem />`. Textos comuns ("Voltar aos projetos", "Galeria", "Arquitetura", "Stack", "Repositório", "Ver no GitHub") vêm de `textosCaso`; textos do caso, do `Caso`.

| Bloco | Conteúdo | Observações |
|---|---|---|
| Topo (escuro) | link "Voltar aos projetos", rótulo `rotulo`, `h1` com o nome, resumo, print do topo em `Moldura` (`caso.moldura`) | print de arquivo ou `EspacoReservado`; envolto por `AberturaDoCaso` (§8). TeamUp: `rh-vagas-desktop.png` em notebook (RF-56). Patrimonial e Gastos: espaço reservado "Print da página inicial ... : a enviar" (Gastos em moldura de celular grande, cortada pela borda inferior). |
| Problema e construção (claro) | `problema` e `construido` | para o Patrimonial, `construido.subsecoes` mostra as fases com seus rótulos, números só na fase 1 |
| Por que é difícil e decisões (escuro) | `dificil` e `decisoes` | listas de filete em `t-corpo-m` com rótulo mono |
| Galeria (claro) | `galeria` | cada item em `Moldura` do tipo dele, imagem real com `alt` (TeamUp: quatro prints, CA-58) ou `EspacoReservado` |
| Arquitetura (escuro) | só com `caso.diagrama`: `DiagramaArquiteturaTeamUp` (§9), que traz a legenda "Arquitetura do TeamUp" | sem `img` (CA-58). O frame do protótipo ainda mostra um espaço reservado para a imagem; vale o requisito (componente desenhado). |
| Stack e repositório (tom alternado) | `stack` em lista de filete; se `repositorio`, botão "Ver no GitHub" em nova aba; se `notaRepositorio`, a frase; link "Voltar aos projetos" | o único `href` externo do bloco e da página (fora cabeçalho e rodapé) é o do repositório (RF-59, RF-70); o Patrimonial não tem botão nem link (RF-65) |

Detalhes:
- "Voltar aos projetos" é `Link` para `rotaDoIdioma(idioma, '/#projetos')` (CA-60), no Topo e no último bloco.
- Hierarquia: `h1` nome; `h2` por seção (`SecaoTexto.titulo`); `h3` nas subseções e itens.
- O conteúdo de Gestão de Gastos segue o RF-68 (sem ferramenta de migração Python na lista de stack nem em "Esquema versionado"), mesmo que a ficha antiga a cite.
- Patrimonial: fase 2 "em desenvolvimento", sem número da fase 1 e sem "em produção" (CA-63).
- O rodapé é o do layout raiz.

## §7 Tom do fundo e do cabeçalho na rolagem

- Cada bloco declara o seu tom com `data-tom="escuro|claro"` e a classe `tom-escuro` ou `tom-claro` (que redefine as variáveis semânticas e o fundo do bloco, §1). Ordem na página inicial: §5.8 (Hero escuro, Sobre claro, Projetos escuro, Como eu trabalho claro, O que vem escuro, Trajetória claro, Perguntas escuro, Contato claro, Rodapé escuro, RF-47). No caso: alternado a partir do Topo escuro (§6).
- Fundo: corte direto na fronteira entre blocos (permitido por RF-48); cada bloco pinta o próprio fundo, então a troca é a própria fronteira subindo com a rolagem, sem JavaScript.
- Cabeçalho: `src/components/movimento/TomDaRolagem.tsx` (cliente, sem props, não renderiza nada). Ao montar, e a cada `ScrollTrigger.refresh`, lê todos os `[data-tom]` do documento (inclui o rodapé do layout) e cria, para cada um, um `ScrollTrigger` com `start: () => 'top ' + linha()` e `end: () => 'bottom ' + linha()`, em que `linha()` é a borda inferior do `[data-cabecalho]` (`getBoundingClientRect().bottom`, cerca de 84 px no desktop e 68 no celular), `invalidateOnRefresh: true`. Quando um bloco passa a conter essa linha, grava `document.documentElement.dataset.tomCabecalho = <tom do bloco>`. Também aplica o tom do bloco que já contém a linha ao montar. A limpeza mata os triggers e volta o atributo a `escuro`.
- O cabeçalho só lê o atributo: `html[data-tom-cabecalho='claro']` troca `--cab-fundo`, `--cab-tinta` e `--cab-linha` (§1). Transição de cor de fundo, texto e botões em `--duracao-tom` (240 ms) com `--curva-tom`. O botão principal do cabeçalho mantém acento e texto escuro nos dois tons. Contraste do texto do cabeçalho com o próprio fundo de pelo menos 4,5:1 nos dois tons (CA-49).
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
- Com retângulo: mede o destino (`[data-print-alvo].getBoundingClientRect()` já no estado final), define a origem como a transformação que leva o destino ao retângulo guardado (`translate` e `scaleX`/`scaleY`, `transform-origin` no canto superior esquerdo), `z-index` acima do conteúdo e abaixo do cabeçalho, `pausarRolagem()`, e anima a transformação até a identidade (cerca de 0,85 s, `expo.out`), ao mesmo tempo em que `[data-abertura-resto]` sobe de `opacity: 0` a 1 (0,5 s, atraso de 0,35 s). No fim: remove a transformação (`clearProps`), `retomarRolagem()`, e o retângulo do print coincide com o do topo (diferença menor que 2 px, CA-51; total abaixo de 1,5 s).
- O conteúdo do caso continua no DOM e legível durante a animação (só `opacity` e `transform`; sem `display`, sem `inert`); o foco de teclado funciona.
- Funciona igual com `EspacoReservado` no lugar do print (RF-54): o alvo é a moldura, que existe nos dois lugares.
- A navegação é um `Link` comum: sem o JavaScript da transição, o clique ou Enter abre a página normalmente (RF-55, CA-55).
- Só `transform` e `opacity`. A limpeza do efeito reverte o contexto do GSAP e chama `retomarRolagem()`.
- Para a escala ser uniforme, a moldura do print no Projetos e a do topo do caso são do mesmo `tipo` de `Moldura` (§3). O topo pode cortar a moldura com a borda inferior da janela por contêiner com `overflow: clip`; o retângulo medido é o da própria moldura, sem corte.
- A transição de volta (do caso para o Início) não existe: o link "Voltar aos projetos" é navegação comum.

## §9 Diagramas desenhados

Quatro SVG em React, sem `img`, sem arquivo de imagem, sem biblioteca, sem animação própria (quem anima é a seção que os usa). Referência visual no Figma (componentes da página Biblioteca, arquivo `iEyITi2FsR3h4uPKCtOnjh`): Diagrama arquitetura TeamUp `46:1656`, Ilustração UML de casos de uso (etapa 01) `47:1718`, de sequência com testes e CI (etapa 03) `48:1621` e de implantação em VPS (etapa 04) `49:1621`. Rótulos, legendas e descrições acessíveis: a ficha do protótipo (seção Como eu trabalho, tabelas de legendas e descrições e lista de rótulos por diagrama), conferidos com o RF-57 e o repositório público do TeamUp. Nada de número ou componente que essas fontes não tragam.

Componentes:

| Componente | Arquivo | Props | Devolve |
|---|---|---|---|
| `DiagramaArquiteturaTeamUp` | `components/diagramas/DiagramaArquiteturaTeamUp.tsx` | `{ idioma: Idioma; className?: string }` | `<figure>` com o SVG e `<figcaption>` "Arquitetura do TeamUp" |
| `IlustracaoEtapa` | `components/diagramas/IlustracoesEtapas.tsx` | `{ etapa: 1 \| 2 \| 3 \| 4; idioma: Idioma; className?: string }` | `<figure>` com o SVG e a legenda da etapa; a etapa 2 devolve `DiagramaArquiteturaTeamUp` |

Conteúdo (`conteudo/diagramas/arquitetura-teamup.ts` e `etapas.ts`): por diagrama, `titulo`, `legenda`, `descricao` (PT e EN, mais de 30 caracteres, citando componentes e relações) e os rótulos internos, em duas versões, `desktop` e `celular` (o celular encurta rótulos e, na sequência, junta GitHub e GitHub Actions em três participantes).

Contrato de desenho:
- `<svg role="img" aria-labelledby="<id>-t <id>-d">` com `<title id>` e `<desc id>` (ids por `useId()`); título e descrição de `conteudo/` (CA-26, CA-90).
- Duas variantes no DOM, alternadas por classe (`hidden lg:block` e `lg:hidden`), cada uma com o seu `viewBox`: desktop `0 0 560 480`, celular `0 0 320 330`. Largura de 100% do contêiner, altura automática, legível em 360 px. A variante oculta (`display: none`) sai da árvore de acessibilidade.
- Cores só por variáveis do tema, para funcionar nos dois tons: caixas com `fill: var(--cor-superficie)` e `stroke: var(--cor-linha-forte)`, painel com `stroke: var(--cor-linha)`, relações e setas em `var(--cor-tinta-esmaecida)` (setas de mensagem em `currentColor`), caixa principal com traço de 2 px em `currentColor`. Nenhum acento (verde sobre claro dá 2,6:1) e nenhuma cor fixa.
- Texto do SVG: Montserrat Medium 14/18 (celular 12/16, caixas pequenas 11/14) para nomes e JetBrains Mono 11/14 para subtítulos de caixa, rótulos de seta e atores; título do diagrama em `rotulo-s`.
- Cada diagrama mostra os elementos nomeados na ficha: casos de uso (atores Candidato, RH e Sistema de IA, casos e a relação include da triagem); arquitetura (portal do candidato e painel do RH em React, API em Java 21 e Spring Boot, banco MySQL, armazenamento de arquivos, serviço de IA via OpenRouter, serviço de notificação em tempo real, HTTPS); sequência (desenvolvedor, GitHub, GitHub Actions, testes JUnit 5, Mockito e MockMvc, mensagens e retorno do status); implantação (navegador, VPS própria com Linux, Nginx servindo o front-end React e repassando `/api`, API como serviço do sistema, MySQL local sem acesso externo, repositório que atualiza a VPS por `git pull`). A implantação não cita Docker: o TeamUp não o usa.
- Usos: etapas de Como eu trabalho (§5.4, onde a figura da etapa 2 é o diagrama de arquitetura) e seção Arquitetura do caso TeamUp (§6, `diagrama: 'arquitetura-teamup'`). A seção Arquitetura do caso não teve rodada no Figma (o frame ainda mostra um espaço reservado): vale o requisito, com o desenho e os textos do mesmo diagrama da Biblioteca.
