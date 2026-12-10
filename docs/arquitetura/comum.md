# Arquitetura comum

Vale para todo o site. O que é só de interface (tema, movimento, componentes, seções) está em `front.md`. Requisitos: `docs/requisitos.md` (versão 2). Ainda não existe código: tudo abaixo é criado do zero em `frontend/`.

Convenções deste documento:
- Caminhos de código são relativos a `frontend/`, salvo `.github/`.
- "Unidade" é uma entrega pequena de código com arquivos-alvo (coluna do mapa de arquivos, §2).
- Texto visível nunca fica fixo em componente: vem de `src/conteudo/` (§3).

## §1 Versões e dependências

| Item | Versão | Observação |
|---|---|---|
| Node no CI | 24 (LTS) | Fixado no workflow (§5). |
| Node local | 22 ou superior | Next exige 20.9 ou superior. A unidade `esqueleto` roda `node -v` e registra a versão; abaixo de 20.9, parar e avisar. `engines.node` do `package.json`: `>=22`. |
| Gerenciador | npm | `package-lock.json` versionado; CI usa `npm ci`. |
| Next.js | 16.x (App Router) | Export estático (§4). Turbopack padrão. |
| React | 19.x | Instalado junto com o Next. |
| TypeScript | 5.x, `strict` | Alias `@/*` para `src/*`. |
| Tailwind CSS | 4.x | Configuração em CSS (`@theme` em `globals.css`), sem `tailwind.config`. |
| ESLint | o que o gerador instalar (config plana) | Script `lint` roda `eslint`. |
| `lenis` | `^1.3` | Rolagem suave. Pacote `lenis` (não o nome antigo `@studio-freight/lenis`). |
| `gsap` | `^3.13` | Traz `ScrollTrigger` e `SplitText`, sem custo desde a 3.13. Nenhum outro pacote do GSAP. |

As versões exatas ficam no `package-lock.json` da primeira instalação; o retorno da unidade `esqueleto` lista as resolvidas.

Comando do gerador (rodado na raiz do repositório):

```
npx create-next-app@latest frontend --ts --tailwind --eslint --app --src-dir --import-alias "@/*" --use-npm --disable-git --yes
```

Opções a somar se a versão instalada as aceitar: a que cria projeto vazio (sem página de exemplo), a que desliga o React Compiler e a que não gera arquivo de instruções para ferramentas. Qualquer arquivo de instruções, README e imagem de exemplo que o gerador criar é apagado.

Scripts: `dev`, `build` (`next build`, gera `out/` por causa do §4), `lint`. Validação bruta: `cd frontend && npm run lint && npx tsc --noEmit && npm run build`.

Regras de dependência:
- Só `lenis` e `gsap` entram além do gerador, e todas na unidade `esqueleto`. As demais unidades não mexem em `package.json`.
- Não entram: `@gsap/react` (usa-se `gsap.context()` em `useEffect`), Framer Motion, biblioteca de ícones, biblioteca de UI, biblioteca de diagramas. Ícones e diagramas são SVG em React. Motivo: RNF-10 e CA-91 (nenhuma dependência além das do fluxo); alternativa descartada: biblioteca de fluxo ou diagrama pronta, pelo mesmo critério.
- Ferramentas de teste (navegador automatizado, auditoria de acessibilidade) não entram nesta árvore de código: quem testar as instala como `devDependencies` no fim, sem tocar `dependencies`.

## §2 Estrutura de pastas, rotas e mapa de arquivos

### Pastas

```
frontend/
  next.config.ts
  public/
    imagens/            (§8)
    curriculo/          (PDF, reservado)
    icone.svg           (ícone do site, §6)
  src/
    app/                rotas, layouts raiz, tema (globals.css, fontes.ts)
    lib/                funções sem interface: idioma, movimento, transição, metadados
    components/
      comum/            Botao, EspacoReservado, Moldura
      layout/           Cabecalho, MenuTelaCheia, Rodape, Carregamento
      movimento/        ProvedorMovimento, TomDaRolagem
      diagramas/        SVG desenhados (usados na página inicial e no caso)
      inicio/           seções da página inicial
      caso/             página de caso
    conteudo/           todo o texto e os dados, PT e EN lado a lado
.github/workflows/publicar.yml
```

Regras de dependência entre pastas:
- `inicio/` e `caso/` nunca importam um do outro. O que as duas usam fica em `comum/`, `layout/`, `movimento/`, `diagramas/`, `lib/` ou `conteudo/navegacao.ts`.
- `conteudo/` não importa componentes. `lib/` não importa componentes nem conteúdo, exceto `lib/metadados.ts` (lê `conteudo/`).
- Componente de seção recebe `idioma` por prop e lê o próprio arquivo de conteúdo; não busca texto em outro lugar.

### Rotas

| URL (sob `/portfolio`) | Arquivo | Layout raiz |
|---|---|---|
| `/` | `src/app/(pt)/page.tsx` | `(pt)/layout.tsx`, `lang="pt-BR"` |
| `/en/` | `src/app/en/page.tsx` | `en/layout.tsx`, `lang="en"` |
| `/projetos/<slug>/` | `src/app/(pt)/projetos/[slug]/page.tsx` | `(pt)` |
| `/en/projetos/<slug>/` | `src/app/en/projetos/[slug]/page.tsx` | `en` |
| qualquer outra | `src/app/global-not-found.tsx` (gera `out/404.html`) | próprio (§4) |

Slugs: `teamup`, `inventario-patrimonial`, `gestao-de-gastos`. Não existe `src/app/layout.tsx` nem `src/app/page.tsx` no estado final.

Layouts raiz (`(pt)` e `en`), mesma composição, mudando só `lang` e `idioma`:
- `<html lang suppressHydrationWarning className={montserrat.variable + jetbrainsMono.variable}>` (o atributo existe porque o Carregamento e o tom do cabeçalho marcam `<html>` antes da hidratação, front.md §5.10 e §7).
- Dentro de `<body>`, nesta ordem: link "pular para o conteúdo" (alvo `#conteudo`); `Carregamento`; `ProvedorMovimento` envolvendo `Cabecalho`, `{children}` e `Rodape`.
- `export const metadata` do idioma, vindo de `conteudo/metadados.ts` (§6).
- Trocar de idioma muda de layout raiz, então o navegador faz carga completa de página. Aceito: o conteúdo é estático, o Carregamento não reaparece (flag de sessão) e o provedor de movimento é recriado. Alternativa descartada: um só layout raiz com `lang` dinâmico, que exigiria API instável de parâmetros de raiz.

### Mapa de arquivos

Unidade = nome da entrega. Dependências: `esqueleto` antes de tudo; `tema`, `comuns`, `moldura` e `movimento-e-contrato` antes das seções; `diagrama-arquitetura` antes de `ilustracoes-etapas`; `tipos` do caso (dentro de `caso-teamup`) antes de `casos-patrimonial-gastos` e `pagina-caso`; `pagina-caso` antes de `abertura-caso`; `montar-pagina` depois de todas as seções da página inicial.

| Arquivo | Responsabilidade | Unidade |
|---|---|---|
| `package.json`, `package-lock.json`, `tsconfig.json`, `eslint.config.*`, `postcss.config.*` | gerados | `esqueleto` |
| `next.config.ts` | export estático, `basePath`, imagens, §4 | `esqueleto` |
| `src/app/globals.css` | tokens, escala tipográfica, utilitários (front.md §1); regras do Lenis; variáveis de tom do cabeçalho (§7 do front) | `tema`, depois `tom-rolagem` |
| `src/app/fontes.ts` | `next/font`: Montserrat e JetBrains Mono | `tema` |
| `src/app/(pt)/layout.tsx`, `src/app/en/layout.tsx` | layouts raiz | `layouts`, depois `montar-pagina` (inclui Cabecalho, Rodape, Carregamento) |
| `src/app/global-not-found.tsx` | página 404 com `html` próprio, PT e EN juntos | `layouts` |
| `src/app/(pt)/page.tsx`, `src/app/en/page.tsx` | renderizam `PaginaInicial` com o idioma | `paginas` |
| `src/app/(pt)/projetos/[slug]/page.tsx` e o de `en` | `generateStaticParams`, `generateMetadata`, renderizam `PaginaCaso` | `rotas-caso` |
| `src/lib/idioma.ts` | tipos e funções de idioma e de caminho (§3) | `comuns` |
| `src/lib/movimento.ts` | utilitários de movimento (front.md §2) | `movimento-e-contrato` |
| `src/lib/transicaoCaso.ts` | contrato do retângulo do print (front.md §8) | `movimento-e-contrato` |
| `src/lib/metadados.ts` | monta `Metadata` das páginas de caso (§6) | `rotas-caso` |
| `src/components/movimento/ProvedorMovimento.tsx` | Lenis, GSAP, contexto, revelação por atributo | `movimento-e-contrato` |
| `src/components/movimento/TomDaRolagem.tsx` | sinal de tom do cabeçalho (front.md §7) | `tom-rolagem` |
| `src/components/comum/Botao.tsx`, `EspacoReservado.tsx` | front.md §3 | `comuns` |
| `src/components/comum/Moldura.tsx` | moldura de notebook e de celular (front.md §3) | `moldura` (unidade a incluir, ver nota abaixo) |
| `src/components/layout/Cabecalho.tsx`, `MenuTelaCheia.tsx` | front.md §4 | `cabecalho-menu` |
| `src/components/layout/Rodape.tsx` | front.md §4 | `rodape` |
| `src/components/layout/Carregamento.tsx` | front.md §5.10 | `carregamento` |
| `src/components/diagramas/DiagramaArquiteturaTeamUp.tsx` | front.md §9 | `diagrama-arquitetura` |
| `src/components/diagramas/IlustracoesEtapas.tsx` | front.md §9 | `ilustracoes-etapas` |
| `src/components/inicio/PaginaInicial.tsx` | `<main>` e composição | `paginas` (esqueleto), `montar-pagina` |
| `src/components/inicio/Hero.tsx` | front.md §5.1 | `hero` |
| `src/components/inicio/Sobre.tsx` | §5.2 | `sobre` |
| `src/components/inicio/Projetos.tsx`, `useProjetoEmFoco.ts` | §5.3 | `projetos`, `projetos-foco-clique` |
| `src/components/inicio/ComoTrabalho.tsx`, `useEtapaEmFoco.ts` | §5.4 | `como-trabalho` |
| `src/components/inicio/OQueVem.tsx` | §5.5 | `o-que-vem` |
| `src/components/inicio/Trajetoria.tsx` | §5.6 | `trajetoria` |
| `src/components/inicio/Contato.tsx` | §5.7 | `contato` |
| `src/components/inicio/Perguntas.tsx` | §5.9 | `perguntas` |
| `src/components/caso/PaginaCaso.tsx` | front.md §6 | `pagina-caso`, `abertura-caso` |
| `src/components/caso/AberturaDoCaso.tsx` | front.md §8 | `abertura-caso` |
| `src/conteudo/metadados.ts` | textos e URL do site por idioma (§6) | `layouts` |
| `src/conteudo/navegacao.ts` | âncoras, itens do menu, contatos, textos do cabeçalho e do menu | `cabecalho-menu` |
| `src/conteudo/rodape.ts` | textos próprios do rodapé | `rodape` |
| `src/conteudo/carregamento.ts` | rótulos acessíveis do carregamento | `carregamento` |
| `src/conteudo/inicio/{hero,sobre,projetos,como-trabalho,o-que-vem,trajetoria,perguntas,contato}.ts` | texto de cada seção | a unidade da seção |
| `src/conteudo/diagramas/{arquitetura-teamup,etapas}.ts` | rótulos e descrições acessíveis dos SVG | `diagrama-arquitetura`, `ilustracoes-etapas` |
| `src/conteudo/casos/tipos.ts`, `teamup.ts` | tipo `Caso` e caso TeamUp | `caso-teamup` |
| `src/conteudo/casos/{inventario-patrimonial,gestao-de-gastos}.ts` | os outros dois casos | `casos-patrimonial-gastos` |
| `src/conteudo/casos/index.ts` | lista, busca por slug, textos comuns dos casos | `pagina-caso` |
| `public/imagens/**` | §8 | `recorte-ada`, `imagens-teamup`, e a unidade de prévias (§8) |
| `.github/workflows/publicar.yml` | §5 | `workflow-pages` |

Acréscimos ao mapa inicialmente previsto, com motivo:
- `components/comum/Moldura.tsx`: as molduras de notebook e de celular são usadas pela página inicial (Projetos) e pelo caso (topo e galeria); como `inicio/` e `caso/` não compartilham arquivo, ficam em `comum/`. Exige uma unidade `moldura` entre `comuns` e `projetos`.
- `src/app/global-not-found.tsx`: a 404 de um site com dois layouts raiz (§4).
- `public/icone.svg` e `public/imagens/og/`: ícone e imagens de prévia (§6 e §8), exigidos por RF-77 e RNF-08.
- `conteudo/casos/index.ts` também exporta os textos comuns dos casos ("Voltar aos projetos", "Galeria" etc.), para não haver texto fixo em `PaginaCaso`.

## §3 Idiomas e conteúdo

`src/lib/idioma.ts` exporta:

| Nome | Assinatura | Uso |
|---|---|---|
| `Idioma` | `'pt' \| 'en'` | idioma de uma página |
| `Traduzido<T>` | `{ pt: T; en: T }` | todo texto ou dado que muda com o idioma |
| `IDIOMAS`, `IDIOMA_PADRAO` | `readonly Idioma[]`, `'pt'` | |
| `traduzir` | `<T>(valor: Traduzido<T>, idioma: Idioma) => T` | leitura de um campo |
| `langHtml` | `(idioma) => 'pt-BR' \| 'en'` | atributo `lang` |
| `rotaDoIdioma` | `(idioma, caminho: string) => string` | `rotaDoIdioma('en', '/projetos/teamup/')` devolve `/en/projetos/teamup/`; PT devolve o caminho sem prefixo. `caminho` começa e termina com `/` (ou termina em `/#ancora`). Sem `basePath` (o `Link` do Next o soma). |
| `idiomaDoCaminho` | `(pathname: string) => Idioma` | `/en` ou `/en/...` é EN |
| `caminhoEquivalente` | `(pathname: string, destino: Idioma) => string` | página equivalente no outro idioma (RF-73): troca o prefixo e mantém o resto (`/projetos/teamup/` vira `/en/projetos/teamup/`). Recebe o `pathname` de `usePathname()` (já sem `basePath`). |
| `caminhoPublico` | `(caminho: string) => string` | soma o `basePath` a um arquivo de `public/` (§4) |
| `ImagemArquivo`, `ImagemReservada`, `ItemVisual` | tipos (abaixo) | imagem real ou espaço reservado |

Conteúdo:
- Um arquivo por seção em `src/conteudo/inicio/<secao>.ts`, uma constante exportada, com PT e EN lado a lado em cada campo (`{ pt: '...', en: '...' }`). Listas viram `Traduzido<string[]>` ou array de objetos com campos `Traduzido`. Nomes técnicos (Java, Spring Boot) entram como string simples quando iguais nos dois idiomas.
- O inglês é tradução do mesmo conteúdo, sem acréscimo (RF-75). Nenhum texto usa travessão nem meia-risca (RNF-09).
- Texto alternativo de imagem, rótulo de espaço reservado e rótulo acessível também são `Traduzido` (RF-76).
- Página equivalente: PT e EN usam os mesmos componentes com a prop `idioma`; as duas rotas de cada página só diferem no idioma passado.

Tipos de imagem, também exportados por `lib/idioma.ts` (são tipos de conteúdo compartilhados pela página inicial e pelos casos, que não importam um do outro):

```
ImagemArquivo   { arquivo: string; largura: number; altura: number; alt: Traduzido<string> }
ImagemReservada { reservado: true; rotulo: Traduzido<string>; detalhe?: Traduzido<string> }
ItemVisual      ImagemArquivo | ImagemReservada
```

`arquivo` é o caminho dentro de `public/` (ex.: `/imagens/teamup/rh-vagas-desktop.png`); o componente aplica `caminhoPublico`. Quando um arquivo reservado passa a existir, troca-se o objeto `ImagemReservada` por `ImagemArquivo` no arquivo de conteúdo, sem mexer em componente (RF-15, RF-20, RF-38).

Tipo `Caso` (`src/conteudo/casos/tipos.ts`):

```
Caso {
  slug: 'teamup' | 'inventario-patrimonial' | 'gestao-de-gastos'
  nome: Traduzido<string>
  rotulo: Traduzido<string>                 // "[SISTEMA WEB] / [RH]"
  resumo: Traduzido<string>
  moldura: 'notebook' | 'celular'           // moldura do print do topo
  topo: ItemVisual                          // print da página inicial do projeto, ou reservado
  problema: SecaoTexto
  construido: SecaoTexto
  dificil: SecaoTexto
  decisoes: SecaoTexto
  galeria: ItemGaleria[]
  diagrama?: 'arquitetura-teamup'           // id de diagrama desenhado, resolvido por PaginaCaso
  stack: { grupo: Traduzido<string>; itens: string }[]
  repositorio?: { url: string }             // ausente no Patrimonial
  notaRepositorio?: Traduzido<string>       // Patrimonial: repositório privado
  metadados: { titulo: Traduzido<string>; descricao: Traduzido<string>; imagemOg: string }
}
SecaoTexto  { titulo: Traduzido<string>; paragrafos: Traduzido<string[]>;
              itens?: { rotulo: Traduzido<string>; texto: Traduzido<string> }[];
              subsecoes?: { rotulo: Traduzido<string>; paragrafos: Traduzido<string[]> }[] }
ItemGaleria { visual: ItemVisual; legenda: Traduzido<string>; moldura: 'notebook' | 'celular' }
```

- `subsecoes` existe para as duas fases do Patrimonial (RF-62, RF-63), com rótulos `[FASE 1] / [EM USO]` e `[FASE 2] / [EM DESENVOLVIMENTO]`; os números da fase 1 ficam só na subseção da fase 1.
- `diagrama` presente: `PaginaCaso` mostra a seção Arquitetura com o componente desenhado correspondente e a legenda "Arquitetura do TeamUp" (front.md §6). Ausente: sem seção.
- `repositorio` ausente: nenhum botão nem link (RF-65). `galeria` item de arquivo ou reservado.
- `casos/index.ts` exporta `casos: Caso[]`, `slugs: string[]`, `buscarCaso(slug: string): Caso | undefined` e `textosCaso: Traduzido<{ voltar, galeria, arquitetura, stack, repositorio, verNoGithub }>`.

Navegação e contatos (`src/conteudo/navegacao.ts`), fonte única para menu, Contato e rodapé:

```
ANCORAS  { inicio, sobre, projetos, comoTrabalho: 'como-trabalho', oQueVem: 'o-que-vem', trajetoria, perguntas, contato }
itens    { id: 'inicio'|'projetos'|'sobre'|'contato'; rotulo: Traduzido<string>; ancora: string }[]
contatos { id: 'email'|'whatsapp'|'linkedin'|'github'; rotulo: string; textoVisivel: string; href: string; externo: boolean }[]
```

O WhatsApp tem `rotulo` e `textoVisivel` iguais a "WhatsApp" e `href` `https://wa.me/5554981613303`. O número só existe nesse `href` (RF-34, RNF-06): nenhum texto, `alt`, `aria-label` nem `title` o contém.

## §4 Export estático e basePath

`next.config.ts`:

| Opção | Valor | Motivo |
|---|---|---|
| `output` | `'export'` | HTML por rota, sem servidor (D-004, RF-77) |
| `basePath` | `'/portfolio'` | endereço do GitHub Pages sem domínio próprio (RF-78, RF-79) |
| `trailingSlash` | `true` | gera `projetos/teamup/index.html` e URLs com barra final (RF-72, CA-21) |
| `images.unoptimized` | `true` | o export estático não tem otimizador |
| `env.NEXT_PUBLIC_BASE_PATH` | `'/portfolio'` | lido por `caminhoPublico`; o valor é definido uma vez, no próprio arquivo |
| `experimental.globalNotFound` | `true` | habilita `global-not-found.tsx` (404 com dois layouts raiz) |

Caminhos:
- `Link` do Next soma o `basePath` sozinho: nele o `href` é sem `/portfolio` (`/projetos/teamup/`, `/#contato`).
- Arquivo de `public/` (imagem, PDF, ícone) usado em `<img>`, `next/image`, `href` de download ou metadados: sempre via `caminhoPublico('/imagens/...')`. Com `images.unoptimized`, o `next/image` usa o `src` como recebido, então a soma é nossa. A unidade `esqueleto` ou `comuns` confere no `out/` que o `src` gerado começa com `/portfolio/` e não tem `/portfolio/portfolio/`.
- `next/image` sempre com `width` e `height` (de `ImagemArquivo`) para não haver deslocamento de layout.
- Fontes: `next/font` gera caminhos com o `basePath`.

Página 404: com dois layouts raiz não existe `not-found.tsx` raiz. `src/app/global-not-found.tsx` exporta o componente com `<html lang="pt-BR"><body>` próprio, importa `globals.css` e as fontes, mostra a mensagem nos dois idiomas ("Página não encontrada" e "Page not found") e dois links (`caminhoPublico('/')` e `caminhoPublico('/en/')`, com `<a>`, porque fora de layout de rota). O build gera `out/404.html`, que o GitHub Pages serve para qualquer rota inexistente do site (RF-77). Fallback se a opção experimental falhar na versão instalada: `public/404.html` escrito à mão (HTML com CSS embutido, mesma mensagem bilíngue), mantendo o resto igual. Alternativa descartada: layout raiz único só para a 404, que reintroduziria o `lang` fixo.

Geração: `generateStaticParams` nas duas rotas de caso devolve só os três slugs e `export const dynamicParams = false`; slug inexistente não gera página. Nenhuma rota de API, nenhum `cookies()`, `headers()` ou recurso dinâmico (D-004). Parâmetros de rota no Next 16 são assíncronos: `const { slug } = await params`.

## §5 Publicação

`.github/workflows/publicar.yml`:

| Ponto | Decisão |
|---|---|
| Gatilhos | `push` na `main` e `workflow_dispatch`. Nada mais (sem `pull_request_target`). |
| Permissões | no nível do workflow: `contents: read`, `pages: write`, `id-token: write`. |
| Concorrência | `group: pages`, `cancel-in-progress: false`. |
| Job `build` | `actions/checkout` (com `persist-credentials: false`), `actions/setup-node` (Node 24, cache npm com `cache-dependency-path: frontend/package-lock.json`), `npm ci`, `npm run lint`, `npx tsc --noEmit`, `npm run build` (todos com `working-directory: frontend`), `actions/configure-pages`, `actions/upload-pages-artifact` com `path: frontend/out`. |
| Job `deploy` | `needs: build`, `environment: github-pages`, `actions/deploy-pages`. |
| Falha | qualquer passo do `build` falho impede o `deploy` e não altera o site publicado (RF-80, CA-80). |
| Ações | fixadas pelo SHA completo (40 caracteres) do commit da versão estável de cada ação oficial, com o número da versão em comentário na mesma linha. Se o SHA não puder ser resolvido, fixar pela tag completa `vX.Y.Z` e registrar. Alternativa descartada: tag móvel de versão maior (`@v4`), que muda sem aviso. |
| Segredos | nenhum no arquivo. A fonte do Pages já é "GitHub Actions" (decisão D-010). |
| Telemetria | `NEXT_TELEMETRY_DISABLED: 1` no ambiente do build. |

## §6 Metadados e prévias por página

- Constante `urlSite = 'https://marcosmilezarek.github.io/portfolio'` em `src/conteudo/metadados.ts`. Todas as URLs de metadados (canônica, `og:url`, `og:image`) são absolutas e montadas com ela; não se usa `metadataBase`, porque a composição com caminho de `basePath` é instável.
- `src/conteudo/metadados.ts`: `Traduzido` com título, descrição e imagem de prévia do site (página inicial) e nome do site. Textos sem travessão, só fatos dos requisitos, título até 60 caracteres e descrição até 160.
- Layout raiz de cada idioma exporta `metadata` com: `title`, `description`, `alternates` (`canonical` da home do idioma e `languages` com `pt-BR` e `en`), `openGraph` (`title`, `description`, `url`, `siteName`, `locale`, `type: 'website'`, `images`), `twitter` (`summary_large_image`) e `icons` (`caminhoPublico('/icone.svg')`). A página inicial herda isso.
- `src/lib/metadados.ts` exporta `construirMetadadosCaso(caso: Caso, idioma: Idioma): Metadata`: mesmo formato, com título `<nome> | Marcos Milezarek`, a descrição do `caso.metadados`, `canonical` da própria página, `alternates.languages` com a equivalente no outro idioma e `og:image` próprio do caso (`caso.metadados.imagemOg`). `generateMetadata` das rotas de caso chama essa função (RF-77, CA-77: título, descrição e imagem distintos entre os três casos).
- Imagens de prévia: `public/imagens/og/inicio.png`, `teamup.png`, `inventario-patrimonial.png`, `gestao-de-gastos.png`, 1200 por 630 px (§8). Enquanto não existirem, o build não falha, mas o rastreamento de links (CA-79) as acusa.
- Ícone: `public/icone.svg` (monograma MM), ligado por `icons`. Sem ele o navegador pede `/favicon.ico` fora do `basePath` e o console registra erro (RNF-08).
- Nenhum rastreador, nenhuma fonte de terceiros em tempo de execução, nenhum cookie (RNF-06). O estado de "carregamento já visto" fica em `sessionStorage`, não em cookie.
- O número de telefone nunca aparece em metadado (CA-86).

## §7 Acessibilidade e movimento reduzido

Piso WCAG 2.2 AA (RNF-01). Regras para todos os componentes:

- Teclado: todo controle é `a` ou `button` nativo; foco visível global (`:focus-visible` com contorno de 2 px na cor de tinta do tom e deslocamento de 3 px, definido em `globals.css`); alvos de toque de pelo menos 44 px.
- Estrutura: um `h1` por página (Hero na página inicial; nome do projeto no caso); seções com `h2`; sem salto de nível. Cada seção é `<section aria-labelledby>` apontando para o seu título. O conteúdo principal fica em `<main id="conteudo">`.
- Imagens: toda imagem informativa tem `alt` do conteúdo (`Traduzido`), descrevendo a tela; decorativas têm `alt=""`. Espaço reservado tem o rótulo como texto visível, não como imagem.
- SVG desenhado: `role="img"` com `aria-labelledby` para `<title>` e `<desc>` (front.md §9).
- Cor: contraste de pelo menos 4,5:1 (3:1 para texto grande e componentes) nos dois tons. O acento verde só vai como fundo de botão com texto `#0B140E`, nunca como marcador sobre fundo claro (2,6:1).
- Idioma: `lang` do `<html>` (§2). Trechos em outro idioma dentro da página (nomes de tecnologia) não precisam de `lang`.
- Menu aberto: `role="dialog"`, `aria-modal="true"`, foco preso, rolagem bloqueada, Esc fecha, foco volta ao botão MENU (RF-03, RF-04; front.md §4).

Movimento reduzido (RF-45, RF-50, RNF-02):
- CSS: em `@media (prefers-reduced-motion: reduce)`, `globals.css` zera as variáveis de duração (`--duracao-tom: 0ms` e as demais), define `scroll-behavior: auto` e esconde o Carregamento.
- JS: todo código que anima (GSAP, Lenis, contador, abertura do caso, sanfona, foco das etapas) consulta `movimentoReduzido()` (front.md §2) antes de criar qualquer animação. Em redução: Lenis não é criado, nada é escondido para depois revelar, o conteúdo aparece no estado final e nenhuma transição é aplicada.
- Conteúdo nunca depende de animação para existir: o HTML estático traz todo o texto (RF-46) e, sem JavaScript, nada fica escondido.
- Só `transform` e `opacity` são animados (mais a troca de variáveis de cor do cabeçalho, front.md §7). Nada anima largura, altura, posição ou margem, exceto a sanfona (front.md §5.9, técnica de linhas de grade).
- Todo efeito criado em `useEffect` ou `useLayoutEffect` devolve a função de limpeza (`gsap.context().revert()`, `observer.disconnect()`, remoção de listener).

## §8 Imagens, procedência e espaços reservados

Arquivos reais em `public/imagens/`:

| Arquivo | Origem e uso |
|---|---|
| `ada-lovelace-recorte.png` | PNG com canal alfa, lado maior até 2400 px, ideal abaixo de 1,5 MB. Retrato de Ada no Hero. |
| `ada-lovelace-original.<ext>` | original em domínio público (Wikimedia Commons), não usado no site. |
| `ada-lovelace-procedencia.txt` | URL da página do arquivo, autor (Alfred Edward Chalon), data (c. 1840), licença (domínio público) e "fundo removido por processamento local". Sem nomear ferramenta. |
| `teamup/login-desktop.png` | repositório público do TeamUp (`docs/imagens/login-desktop.png`). Galeria do caso. |
| `teamup/rh-vagas-desktop.png` | idem (`rh-vagas-desktop.png`). Página inicial do projeto: bloco Projetos e topo do caso. |
| `teamup/candidato-curriculo-desktop.png` | idem. Galeria. |
| `teamup/candidato-vaga-mobile.png` | idem. "Vaga no celular": sobreposto no Projetos e na galeria. |
| `og/inicio.png`, `og/teamup.png`, `og/inventario-patrimonial.png`, `og/gestao-de-gastos.png` | prévias de compartilhamento (§6), 1200 por 630, texto sobre fundo escuro com tokens do tema, sem imagem de terceiros. |

Reservados (aparecem como `EspacoReservado` até existirem; o nome previsto vale para quando chegarem):

| Item | Rótulo visível PT | Arquivo previsto |
|---|---|---|
| Foto do Marcos (Sobre e Contato) | "Foto do Marcos: a enviar" | `marcos-milezarek.<ext>` |
| Página inicial do Inventário Patrimonial (Projetos e topo do caso) | "Print da página inicial do Inventário Patrimonial: a enviar" | `inventario-patrimonial/pagina-inicial-desktop.png` |
| Página inicial da Gestão de Gastos (Projetos e topo do caso) | "Print da página inicial da Gestão de Gastos: a enviar" | `gestao-de-gastos/pagina-inicial-mobile.png` |
| Galerias do Patrimonial e do Gastos | "Print do Inventário Patrimonial: a enviar" e "Print da Gestão de Gastos: a enviar" | sem nome ainda |
| Currículo em PDF | "Currículo em PDF: em breve" | `public/curriculo/marcos-milezarek-curriculo-pt.pdf` (só português, sem telefone) |

Regras:
- Os rótulos em EN são tradução fiel e vivem no `conteudo/`; nunca imagem de banco nem inventada.
- A procedência de todas as imagens fica registrada (CA-87): reais do TeamUp (repositório público do próprio autor), Ada (domínio público) e as de prévia (próprias).
- O recorte de Ada fica encostado na borda direita da janela (RF-10): o contêiner do retrato vai até a borda, sem margem lateral, e a imagem tem `object-position` à direita.
- O crédito de Ada vive em dois lugares: `alt` (PT e EN, com "Chalon", "1840" e "domínio público" / "public domain") em `conteudo/inicio/hero.ts` e o arquivo de procedência. Nenhum texto visível o repete (CA-10).
- Item de galeria de `Caso` e foto aceitam arquivo ou reservado (§3). O currículo é governado por uma propriedade `arquivo: string | null` em `conteudo/inicio/contato.ts`: `null` mostra o espaço reservado desativado; com valor, vira `a` com `download`. Alternativa descartada: checar a existência do arquivo no build, que esconde o estado e dificulta a revisão. Regra de revisão: `arquivo` preenchido exige o PDF em `public/curriculo/`.
- Antes de usar um print do TeamUp, abrir o arquivo e conferir que não mostra dado pessoal real.

## §9 Riscos

| Risco | Efeito | Tratamento |
|---|---|---|
| Next 16, Tailwind 4 e GSAP 3.13 mudam APIs entre versões | código que não compila ou comportamento diferente | ler a documentação da versão instalada antes de usar opção, plugin ou função; registrar versões resolvidas |
| `global-not-found` é experimental | build falha ou 404 sem estilo | fallback `public/404.html` (§4) |
| `next/image` não receber `basePath` com `unoptimized` | imagens 404 em produção | conferência do `out/` na unidade que cria o primeiro uso; CA-79 |
| Troca PT/EN com carga completa | recria Lenis e GSAP; salto visual | aceito (§2); Carregamento não repete (flag de sessão) |
| Título revelado por linha pisca ao carregar (texto visível, depois escondido, depois revelado) | pior primeira impressão em revisita | o Carregamento cobre a primeira visita; se a revisão achar o piscar, a revelação passa a esconder via CSS desde o HTML (atributo no `<html>`) |
| Lenis, ScrollTrigger e `position: sticky` juntos | marcadores fora de posição após troca de rota ou redimensionamento | ancestrais de sticky sem `overflow` diferente de `visible` ou `clip`; `ScrollTrigger.refresh()` após troca de rota e após `document.fonts.ready` |
| Desempenho móvel (RNF-04): PNG de Ada e JavaScript do GSAP | nota de Desempenho abaixo de 90 | `priority` só no retrato; recorte até 2400 px e abaixo de 1,5 MB; fontes `display: swap`; demais imagens com carregamento tardio |
| Fontes do Google baixadas no build | build sem rede falha | CI tem rede; para build offline, trocar para `next/font/local` com os mesmos arquivos (mesma licença livre) |
| Acento verde sobre fundo claro (2,6:1) | falha de contraste | uso restrito a botão com texto escuro (§7) |
| Prints, foto e PDF ainda não existem | casos com espaços reservados (G-04) | tipos aceitam arquivo ou reservado (§3); troca é só de conteúdo |
| `sessionStorage` indisponível (modo restrito) | exceção em Carregamento e transição | todo acesso em `try/catch`; sem ele, o Carregamento roda e a transição não anima |
| Rótulos de diagramas e fatos técnicos errados | afirmação falsa no site (RNF-05) | rótulos e descrições vêm da ficha do protótipo e do RF-57; a implantação do TeamUp é VPS com Nginx, API como serviço do sistema e MySQL local, sem Docker |
| Ferramenta de migração de dados na lista da Gestão de Gastos | RF-68 e RF-27 versão 2 não a citam | o conteúdo segue os requisitos, não a ficha antiga |

Varreduras de revisão (comandos de leitura, rodados em `frontend/`):
- travessão e meia-risca: busca pelos caracteres U+2014 e U+2013 em `src/` e em `out/` deve voltar vazia;
- número do WhatsApp: `grep -rn 5554981613303 src` só em `conteudo/navegacao.ts`; em `out/`, só dentro de `href`;
- `grep -rni geist src` e `grep -rni alembic src` vazios;
- `grep -rn "<img" src/components/diagramas` vazio e nenhum `img` dentro das etapas de Como eu trabalho.

## §10 Cobertura dos requisitos

| Requisitos | Onde |
|---|---|
| RF-01 a RF-06 | front.md §4 (cabeçalho, menu), §2 (rolagem bloqueada), §7 |
| RF-07 a RF-11 | front.md §5.1; comum §8 (imagem de Ada) |
| RF-13, RF-15 | front.md §5.2 |
| RF-16 a RF-23 | front.md §5.3; comum §3 e §8 |
| RF-24 a RF-26, RF-81 | front.md §5.4 e §9 |
| RF-27, RF-28 | front.md §5.5 |
| RF-29, RF-30 | front.md §5.6 |
| RF-31 a RF-33 | front.md §5.9 |
| RF-34 a RF-39 | front.md §5.7; comum §3 e §8 |
| RF-40 a RF-42 | front.md §4 |
| RF-43 a RF-46 | front.md §5.10 e §2 |
| RF-47 a RF-50 | front.md §7 e §1 |
| RF-51 a RF-55 | front.md §8 e §6 |
| RF-56 a RF-71 | front.md §6; comum §3 |
| RF-72 a RF-76 | comum §2, §3 |
| RF-77 a RF-80 | comum §4, §5, §6 |
| RNF-01 a RNF-03 | comum §7; front.md §1 |
| RNF-04 | comum §9 |
| RNF-05 a RNF-07 | comum §3, §6, §8, §9 |
| RNF-08, RNF-09 | comum §6, §9 |
| RNF-10 | comum §1; front.md §2 e §5.4 |

## §11 Unidades de trabalho e critério de pronto

Cada unidade toca no máximo três arquivos (arquivos-alvo no mapa do §2). Em todas, além do critério abaixo: validação bruta com saída 0 (§1), nenhum texto visível fixo em componente, nenhum travessão nem meia-risca, nenhum segredo.

| Unidade | Critério de pronto |
|---|---|
| `esqueleto` | gerador rodado como no §1; `next.config.ts` como no §4; `lenis` e `gsap` instalados; `out/index.html` existe após o build; sem arquivo de instruções, README nem imagem de exemplo; versões resolvidas registradas. |
| `tema` | variáveis, utilitários e regras de front.md §1 existem; fontes por `next/font`; `grep -rni geist src` vazio. |
| `comuns` | `lib/idioma.ts` com as assinaturas do §3; `Botao` e `EspacoReservado` com as props de front.md §3; `EspacoReservado` expõe o rótulo a leitores de tela. |
| `moldura` | `Moldura` com as props e proporções de front.md §3; aceita `data-print-alvo`. |
| `movimento-e-contrato` | provedor, utilitários e sinal de carregamento de front.md §2; contrato de front.md §8 (guardar, ler, limpar) sem quebrar sem `sessionStorage`; com redução de movimento, Lenis não é criado. |
| `paginas` | as duas páginas renderizam `PaginaInicial` com o idioma certo; `out/index.html` e `out/en/index.html` existem. |
| `layouts` | `src/app/layout.tsx` removido; `lang` `pt-BR` e `en`; `global-not-found.tsx` gera `out/404.html`; metadados do §6 por idioma. |
| `cabecalho-menu` | front.md §4: menu por teclado, Esc, foco devolvido, WhatsApp só no `href` de `navegacao.ts`. |
| `hero`, `sobre`, `projetos`, `projetos-foco-clique`, `como-trabalho`, `o-que-vem`, `trajetoria`, `contato`, `perguntas`, `carregamento`, `rodape` | a seção de front.md §5 (ou §4 e §5.10) com os textos exatos dos requisitos, PT e EN, o tom e o `id` de §5.8 e o comportamento de movimento reduzido descrito. |
| `diagrama-arquitetura`, `ilustracoes-etapas` | contrato de front.md §9: sem `img`, `title` e `desc` em PT e EN, duas variantes, só variáveis de tema. |
| `tom-rolagem` | front.md §7: cabeçalho troca de tom ao cruzar a borda, instantâneo com redução de movimento. |
| `montar-pagina` | ordem, `id` e tom de front.md §5.8; Cabecalho, Rodape e Carregamento nos dois layouts; `TomDaRolagem` montado. |
| `caso-teamup`, `casos-patrimonial-gastos` | tipo `Caso` do §3; textos e fatos dos requisitos; Patrimonial sem link e sem número na fase 2; TeamUp com os quatro prints e `diagrama`. |
| `pagina-caso`, `abertura-caso`, `rotas-caso` | front.md §6 e §8; três slugs gerados em cada idioma, slug inexistente sem página; metadados próprios por caso. |
| `recorte-ada`, `imagens-teamup` | arquivos e nomes do §8; procedência registrada. |
| prévias e ícone (unidade a incluir) | `public/imagens/og/*.png` e `public/icone.svg` do §6 e §8. |
| `workflow-pages` | `publicar.yml` como no §5. |
