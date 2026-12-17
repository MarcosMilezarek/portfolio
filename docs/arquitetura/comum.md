# Arquitetura comum

Vale para todo o site. O que é só de interface (tema, movimento, componentes, seções) está em `front.md`. Requisitos: `docs/requisitos.md`; este documento se baseia no texto deles na sua revisão 2 (a marca `Versão` dos requisitos indica a revisão do texto; todos os RFs valem na primeira publicação do site). Ainda não existe código: tudo abaixo é criado do zero em `frontend/`.

Convenções deste documento:
- Caminhos de código são relativos a `frontend/`, salvo `.github/`.
- A ordem de implementação (§2) diz quais arquivos dependem de quais; os critérios técnicos de pronto por área estão no §11.
- Texto visível nunca fica fixo em componente: vem de `src/conteudo/` (§3).

## §1 Versões e dependências

| Item | Versão | Observação |
|---|---|---|
| Node no CI | 24 (LTS) | Fixado no workflow (§5). |
| Node local | 22 ou superior | Next exige 20.9 ou superior. Antes de gerar o projeto (ordem 1, §2) confere-se `node -v`; abaixo de 20.9, o projeto não é gerado. `engines.node` do `package.json`: `>=22`. |
| Gerenciador | npm | `package-lock.json` versionado; CI usa `npm ci`. |
| Next.js | 16.x (App Router) | Export estático (§4). Turbopack padrão. |
| React | 19.x | Instalado junto com o Next. |
| TypeScript | 5.x, `strict` | Alias `@/*` para `src/*`. |
| Tailwind CSS | 4.x | Configuração em CSS (`@theme` em `globals.css`), sem `tailwind.config`. |
| ESLint | o que o gerador instalar (config plana) | Script `lint` roda `eslint`. |
| `lenis` | `^1.3` | Rolagem suave. Pacote `lenis` (não o nome antigo `@studio-freight/lenis`). |
| `gsap` | `^3.13` | Traz `ScrollTrigger` e `SplitText`, sem custo desde a 3.13. Nenhum outro pacote do GSAP. |
| `motion` | `^12.43.0` | Importado como `motion/react`. Só para os componentes de texto e de fundo de `src/components/ui/` (front.md §2, Efeitos de texto e fundo), que foram adaptados de componentes públicos (a URL de origem fica em comentário no topo de cada arquivo) e já são escritos com ela. Convive com o GSAP: o GSAP segue com as revelações por atributo, a rolagem e o foco por rolagem (front.md §2); `motion` não é usada para isso. |

As versões exatas ficam no `package-lock.json` da primeira instalação.

Comando do gerador (rodado na raiz do repositório):

```
npx create-next-app@latest frontend --ts --tailwind --eslint --app --src-dir --import-alias "@/*" --use-npm --disable-git --yes
```

Opções a somar se a versão instalada as aceitar: a que cria projeto vazio (sem página de exemplo), a que desliga o React Compiler e a que não gera arquivo de instruções para ferramentas. Qualquer arquivo de instruções, README e imagem de exemplo que o gerador criar é apagado.

Scripts: `dev`, `build` (`next build`, gera `out/` por causa do §4), `lint`. Validação bruta: `cd frontend && npm run lint && npx tsc --noEmit && npm run build`.

Regras de dependência:
- Só `lenis` e `gsap` entram além do gerador, ambas na ordem 1 do §2, e depois `motion` (acréscimo da frente de efeitos, motivo na tabela acima). Os demais passos da ordem não mexem em `package.json`.
- Convivência de `motion` e GSAP: `motion` só é importada em `src/components/ui/` e na `Entrada` do Hero (front.md §5.1), nunca em `lib/` nem no provedor. Quem precisa de revelação por rolagem de texto comum continua com `data-revelar` e `data-revelar-item` (GSAP e CSS). Motivo: um só mecanismo para cada tipo de animação; alternativa descartada: reescrever os componentes adaptados em GSAP, que perderia a fidelidade ao original e o custo não compensa.
- Não entram: `@gsap/react` (usa-se `gsap.context()` em `useEffect`), o pacote antigo `framer-motion` (o `motion` acima é o pacote atual da mesma biblioteca, com a regra de convivência), biblioteca de ícones, biblioteca de UI, biblioteca de diagramas. Ícones e diagramas são SVG em React. Motivo: RNF-10 e CA-91 (o fluxo animado e as ilustrações não acrescentam dependência); alternativa descartada: biblioteca de diagrama pronta, pelo mesmo critério.
- Imagens de prévia e ícone não pedem dependência no projeto (método no §8).
- Ferramentas de teste (navegador automatizado, auditoria de acessibilidade) não entram em `dependencies`: se usadas, entram como `devDependencies`.

## §2 Estrutura de pastas, rotas e mapa de arquivos

### Pastas

```
frontend/
  next.config.ts
  assets-fonte/         originais não publicados (§8); fora de public/, não vão ao out/
  public/
    imagens/            (§8)
    curriculo/          (PDF, reservado)
    icone.svg           (ícone do site, §6)
  src/
    app/                rotas, layouts raiz, tema (globals.css, fontes.ts)
    lib/                funções sem interface: idioma, movimento, transição, metadados
    components/
      comum/            Botao, EspacoReservado, Moldura
      ui/               efeitos de texto e de fundo adaptados (front.md §2, Efeitos de texto e fundo)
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
- `<html lang suppressHydrationWarning className={geist.variable + geistMono.variable}>` (o atributo existe porque o Carregamento e o tom do cabeçalho marcam `<html>` antes da hidratação, front.md §5.10 e §7).
- Dentro de `<body>`, nesta ordem: link "pular para o conteúdo" (alvo `#conteudo`); `Carregamento`; `ProvedorMovimento` envolvendo `Cabecalho`, `{children}` e `Rodape`.
- `export const metadata` do idioma, vindo de `conteudo/metadados.ts` (§6).
- Trocar de idioma muda de layout raiz, então o navegador faz carga completa de página. Aceito: o conteúdo é estático, o Carregamento não reaparece (flag de sessão) e o provedor de movimento é recriado. Alternativa descartada: um só layout raiz com `lang` dinâmico, que exigiria API instável de parâmetros de raiz.

### Mapa de arquivos

Ordem de implementação (dependências entre arquivos): a coluna "Ordem" numera os passos; o que tem número menor vem antes, e arquivos com o mesmo número são independentes entre si. Ordem 1 (projeto base) antes de tudo; 2 a 5 (tema, idioma e componentes comuns, moldura, movimento) antes das seções da página inicial (11); o diagrama de arquitetura (9) antes das ilustrações das etapas (10); o tipo `Caso` (14) antes dos outros casos (15) e da página de caso (16); a página de caso (16) antes da abertura do caso (17); a montagem da página inicial (13) depois de todas as seções (11). Os passos 19 (imagens), 20 (prévias e ícone) e 21 (workflow) não dependem de código e podem ser feitos a qualquer momento; os arquivos de `public/` dos passos 19 e 20 precisam existir antes do build final.

| Arquivo | Responsabilidade | Ordem |
|---|---|---|
| `package.json`, `package-lock.json`, `tsconfig.json`, `eslint.config.*`, `postcss.config.*` | gerados | 1 |
| `next.config.ts` | export estático, `basePath`, imagens, §4 | 1 |
| `src/app/globals.css` | tokens, escala tipográfica, utilitários (front.md §1); regras do Lenis; variáveis de tom do cabeçalho (§7 do front) | 2; completado no 12 |
| `src/app/fontes.ts` | `next/font`: Geist e Geist Mono (`geist`, `geistMono`) | 2 |
| `src/app/(pt)/layout.tsx`, `src/app/en/layout.tsx` | layouts raiz | 6; completados no 13 (inclui Cabecalho, Rodape, Carregamento) |
| `src/app/global-not-found.tsx` | página 404 com `html` próprio, PT e EN juntos | 6 |
| `src/app/(pt)/page.tsx`, `src/app/en/page.tsx` | renderizam `PaginaInicial` com o idioma | 7 |
| `src/app/(pt)/projetos/[slug]/page.tsx` e o de `en` | `generateStaticParams`, `generateMetadata`, renderizam `PaginaCaso` | 18 |
| `src/lib/idioma.ts` | tipos e funções de idioma e de caminho (§3) | 3 |
| `src/lib/movimento.ts` | utilitários de movimento (front.md §2) | 5 |
| `src/lib/utils.ts` | `cn(...classes)`: junta nomes de classe, ignorando valores falsos | 5 |
| `src/components/ui/{animated-gradient,blur-reveal,highlighted-text,marquee,slide-up-text,special-text}.tsx`, `marquee.module.css` | efeitos de texto e de fundo (front.md §2, Efeitos de texto e fundo); dependem de `motion` (§1) e de `lib/movimento.ts` | antes do 11 e do 8 (Rodape) |
| `src/lib/transicaoCaso.ts` | contrato do retângulo do print (front.md §8) | 5 |
| `src/lib/metadados.ts` | monta `Metadata` das páginas de caso (§6) | 18 |
| `src/components/movimento/ProvedorMovimento.tsx` | Lenis, GSAP, contexto, revelação por atributo | 5 |
| `src/components/movimento/TomDaRolagem.tsx` | sinal de tom do cabeçalho (front.md §7) | 12 |
| `src/components/comum/Botao.tsx`, `EspacoReservado.tsx` | front.md §3 | 3 |
| `src/components/comum/Moldura.tsx` | moldura de notebook e de celular (front.md §3) | 4 (ver nota abaixo) |
| `src/components/layout/Cabecalho.tsx`, `MenuTelaCheia.tsx` | front.md §4 | 8 |
| `src/components/layout/Rodape.tsx` | front.md §4 | 8 |
| `src/components/layout/Carregamento.tsx` | front.md §5.10 | 8 |
| `src/components/diagramas/DiagramaArquiteturaTeamUp.tsx` | front.md §9 | 9 |
| `src/components/diagramas/IlustracoesEtapas.tsx` | front.md §9 | 10 |
| `src/components/inicio/PaginaInicial.tsx` | `<main>` e composição | 7 (esqueleto); 13 (completo) |
| `src/components/inicio/Hero.tsx` | front.md §5.1 | 11 |
| `src/components/inicio/Sobre.tsx` | §5.2 | 11 |
| `src/components/inicio/Projetos.tsx`, `useProjetoEmFoco.ts` | §5.3 | 11 |
| `src/components/inicio/ComoTrabalho.tsx`, `useEtapaEmFoco.ts` | §5.4 | 11 (depois do 10) |
| `src/components/inicio/OQueVem.tsx` | §5.5 | 11 |
| `src/components/inicio/Trajetoria.tsx` | §5.6 | 11 |
| `src/components/inicio/Contato.tsx` | §5.7 | 11 |
| `src/components/inicio/Perguntas.tsx` | §5.9 | 11 |
| `src/components/caso/PaginaCaso.tsx` | front.md §6 | 16; completado no 17 |
| `src/components/caso/AberturaDoCaso.tsx` | front.md §8 | 17 |
| `src/conteudo/metadados.ts` | textos e URL do site por idioma (§6) | 6 |
| `src/conteudo/navegacao.ts` | âncoras, itens do menu, contatos, textos do cabeçalho e do menu | 8 |
| `src/conteudo/rodape.ts` | textos próprios do rodapé | 8 |
| `src/conteudo/carregamento.ts` | rótulos acessíveis do carregamento | 8 |
| `src/conteudo/inicio/{hero,sobre,projetos,como-trabalho,o-que-vem,trajetoria,perguntas,contato}.ts` | texto de cada seção | 11, junto da seção |
| `src/conteudo/diagramas/{arquitetura-teamup,etapas}.ts` | rótulos e descrições acessíveis dos SVG | 9 e 10 |
| `src/conteudo/casos/tipos.ts`, `teamup.ts` | tipo `Caso` e caso TeamUp | 14 |
| `src/conteudo/casos/{inventario-patrimonial,gestao-de-gastos}.ts` | os outros dois casos | 15 |
| `src/conteudo/casos/index.ts` | lista, busca por slug, textos comuns dos casos | 16 |
| `public/imagens/ada-lovelace-recorte.png`, `ada-lovelace-procedencia.txt`, `public/imagens/teamup/**`, `assets-fonte/ada-lovelace-original.<ext>` | §8 | 19 (independente do código) |
| `public/icone.svg`, `public/imagens/og/**` | §6 e §8 | 20 (independente do código; antes do build final) |
| `.github/workflows/publicar.yml` | §5 | 21 (independente do código) |

Acréscimos ao mapa inicialmente previsto, com motivo:
- `components/ui/` e `lib/utils.ts`: efeitos de texto e de fundo usados por Hero, Sobre, Como eu trabalho, O que vem e Rodapé. Ficam fora de `comum/` porque são adaptados de código de terceiros (§1) e seguem o estilo do original; `inicio/` e `layout/` os importam, `ui/` não importa de nenhuma delas (só de `lib/`).
- `components/comum/Moldura.tsx`: as molduras de notebook e de celular são usadas pela página inicial (Projetos) e pelo caso (topo e galeria); como `inicio/` e `caso/` não compartilham arquivo, ficam em `comum/`. Entra na ordem antes de Projetos (4, depois dos componentes comuns).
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

`arquivo` é o caminho dentro de `public/` (ex.: `/imagens/teamup/inicio-rh-vagas-desktop.png`); o componente aplica `caminhoPublico`. Quando um arquivo reservado passa a existir, troca-se o objeto `ImagemReservada` por `ImagemArquivo` no arquivo de conteúdo, sem mexer em componente (RF-15, RF-20, RF-38).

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
| `output` | `'export'` | HTML por rota, sem servidor: o GitHub Pages só serve arquivos estáticos (RF-77) |
| `basePath` | `'/portfolio'` | endereço do GitHub Pages sem domínio próprio (RF-78, RF-79) |
| `trailingSlash` | `true` | gera `projetos/teamup/index.html` e URLs com barra final (RF-72, CA-21) |
| `images.unoptimized` | `true` | o export estático não tem otimizador |
| `env.NEXT_PUBLIC_BASE_PATH` | `'/portfolio'` | lido por `caminhoPublico`; o valor é definido uma vez, no próprio arquivo |
| `experimental.globalNotFound` | `true` | habilita `global-not-found.tsx` (404 com dois layouts raiz) |

Caminhos:
- `Link` do Next soma o `basePath` sozinho: nele o `href` é sem `/portfolio` (`/projetos/teamup/`, `/#contato`).
- Arquivo de `public/` (imagem, PDF, ícone) usado em `<img>`, `next/image`, `href` de download ou metadados: sempre via `caminhoPublico('/imagens/...')`. Com `images.unoptimized`, o `next/image` usa o `src` como recebido, então a soma é nossa. Quem cria o primeiro uso (ordem 3 ou 1, §2) confere no `out/` que o `src` gerado começa com `/portfolio/` e não tem `/portfolio/portfolio/`.
- `next/image` sempre com `width` e `height` (de `ImagemArquivo`) para não haver deslocamento de layout.
- Fontes: `next/font` gera caminhos com o `basePath`.

Página 404: com dois layouts raiz não existe `not-found.tsx` raiz. `src/app/global-not-found.tsx` exporta o componente com `<html lang="pt-BR"><body>` próprio, importa `globals.css` e as fontes, mostra a mensagem nos dois idiomas ("Página não encontrada" e "Page not found") e dois links (`caminhoPublico('/')` e `caminhoPublico('/en/')`, com `<a>`, porque fora de layout de rota). O build gera `out/404.html`, que o GitHub Pages serve para qualquer rota inexistente do site (RF-77). Fallback se a opção experimental falhar na versão instalada: `public/404.html` escrito à mão (HTML com CSS embutido, mesma mensagem bilíngue), mantendo o resto igual. Alternativa descartada: layout raiz único só para a 404, que reintroduziria o `lang` fixo.

Geração: `generateStaticParams` nas duas rotas de caso devolve só os três slugs e `export const dynamicParams = false`; slug inexistente não gera página. Nenhuma rota de API, nenhum `cookies()`, `headers()` ou recurso dinâmico (o site é só arquivos estáticos). Parâmetros de rota no Next 16 são assíncronos: `const { slug } = await params`.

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
| Segredos | nenhum no arquivo. A fonte do Pages é "GitHub Actions" (configuração do repositório, não do arquivo). |
| Telemetria | `NEXT_TELEMETRY_DISABLED: 1` no ambiente do build. |

## §6 Metadados e prévias por página

- Constante `urlSite = 'https://marcosmilezarek.github.io/portfolio'` em `src/conteudo/metadados.ts`. Todas as URLs de metadados (canônica, `og:url`, `og:image`) são absolutas e montadas com ela; não se usa `metadataBase`, porque a composição com caminho de `basePath` é instável.
- `src/conteudo/metadados.ts`: `Traduzido` com título, descrição e imagem de prévia do site (página inicial) e nome do site. Textos sem travessão, só fatos dos requisitos, título até 60 caracteres e descrição até 160.
- Layout raiz de cada idioma exporta `metadata` com: `title`, `description`, `alternates` (`canonical` da home do idioma e `languages` com `pt-BR` e `en`), `openGraph` (`title`, `description`, `url`, `siteName`, `locale`, `type: 'website'`, `images`), `twitter` (`summary_large_image`) e `icons` (`caminhoPublico('/icone.svg')`). A página inicial herda isso.
- `src/lib/metadados.ts` exporta `construirMetadadosCaso(caso: Caso, idioma: Idioma): Metadata`: mesmo formato, com título `<nome> | Marcos Milezarek`, a descrição do `caso.metadados`, `canonical` da própria página, `alternates.languages` com a equivalente no outro idioma e `og:image` próprio do caso (`caso.metadados.imagemOg`). `generateMetadata` das rotas de caso chama essa função (RF-77, CA-77: título, descrição e imagem distintos entre os três casos).
- Imagens de prévia: `public/imagens/og/inicio.png`, `teamup.png`, `inventario-patrimonial.png`, `gestao-de-gastos.png`, 1200 por 630 px, geradas pelo método do §8 (ordem 20, §2). Enquanto não existirem, o build não falha, mas o rastreamento de links (CA-79) as acusa.
- Ícone: `public/icone.svg` (monograma MM, escrito à mão, §8), ligado por `icons`. Sem ele o navegador pede `/favicon.ico` fora do `basePath` e o console registra erro (RNF-08).
- Nenhum rastreador, nenhuma fonte de terceiros em tempo de execução, nenhum cookie (RNF-06). O estado de "carregamento já visto" fica em `sessionStorage`, não em cookie.
- O número de telefone nunca aparece em metadado (CA-86).

## §7 Acessibilidade e movimento reduzido

Piso WCAG 2.2 AA (RNF-01). Regras para todos os componentes:

- Teclado: todo controle é `a` ou `button` nativo; foco visível global (`:focus-visible` com contorno de 2 px na cor de tinta do tom e deslocamento de 3 px, definido em `globals.css`); alvos de toque de pelo menos 44 px.
- Estrutura: um `h1` por página (Hero na página inicial; nome do projeto no caso); seções com `h2`; sem salto de nível. Cada seção é `<section aria-labelledby>` apontando para o seu título. O conteúdo principal fica em `<main id="conteudo">`.
- Imagens: toda imagem informativa tem `alt` do conteúdo (`Traduzido`), descrevendo a tela; decorativas têm `alt=""`. Espaço reservado tem o rótulo como texto visível, não como imagem.
- SVG desenhado: `role="img"` com `aria-labelledby` para `<title>` e `<desc>` (front.md §9).
- Cor: contraste de pelo menos 4,5:1 (3:1 para texto grande e componentes) nos dois tons. O destaque (`#BFFFA3`) nunca é texto nem marcador sobre fundo claro (1,01:1); sobre o claro vale `--cor-acento-texto` (`#4C6641`), e o botão principal inverte para preto com texto destaque (front.md §1).
- Idioma: `lang` do `<html>` (§2). Trechos em outro idioma dentro da página (nomes de tecnologia) não precisam de `lang`.
- Menu aberto: `role="dialog"`, `aria-modal="true"`, foco preso, rolagem bloqueada, Esc fecha, foco volta ao botão MENU (RF-03, RF-04; front.md §4).

Movimento reduzido (RF-45, RF-50, RNF-02):
- CSS: em `@media (prefers-reduced-motion: reduce)`, `globals.css` zera as variáveis de duração (`--duracao-tom: 0ms` e as demais), define `scroll-behavior: auto` e esconde o Carregamento.
- JS: todo código que anima (GSAP, Lenis, abertura do caso, sanfona, foco das etapas; o contador do Carregamento é CSS, front.md §5.10) consulta `movimentoReduzido()` (front.md §2) antes de criar qualquer animação. Em redução: Lenis não é criado, nada é escondido para depois revelar, o conteúdo aparece no estado final e nenhuma transição é aplicada.
- Conteúdo nunca depende de animação para existir: o HTML estático traz todo o texto (RF-46) e, sem JavaScript, nada fica escondido.
- Só `transform` e `opacity` são animados (mais a troca de variáveis de cor do cabeçalho, front.md §7). Nada anima largura, altura, posição ou margem, exceto a sanfona (front.md §5.9, técnica de linhas de grade).
- Todo efeito criado em `useEffect` ou `useLayoutEffect` devolve a função de limpeza (`gsap.context().revert()`, `observer.disconnect()`, remoção de listener).

## §8 Imagens, procedência e espaços reservados

Arquivos reais em `public/imagens/` (publicados):

| Arquivo | Origem e uso |
|---|---|
| `ada-lovelace-recorte.png` | PNG com canal alfa, lado maior até 2400 px, ideal abaixo de 1,5 MB. Retrato de Ada no Hero. |
| `ada-lovelace-procedencia.txt` | URL da página do arquivo, autor (Alfred Edward Chalon), data (c. 1840), licença (domínio público) e "fundo removido por processamento local". Sem nomear ferramenta. |
| `marcos-recorte.webp` | WebP com fundo recortado, 900 por 946 px (`ImagemArquivo` de `conteudo/inicio/sobre.ts`). Foto do Marcos na seção Sobre (a de Contato segue reservada, ver "Reservados"). O recorte é feito por processamento local; a foto original não entra no repositório (fica fora dele, só com o autor). |
| `teamup/login-desktop.png` | repositório público do TeamUp (`docs/imagens/login-desktop.png`). Galeria do caso. |
| `teamup/rh-vagas-desktop.png` | idem (`rh-vagas-desktop.png`). Galeria do caso (só ela). |
| `teamup/candidato-curriculo-desktop.png` | idem. Galeria. |
| `teamup/candidato-vaga-mobile.png` | idem. "Vaga no celular": galeria do caso (só ela). |
| `teamup/inicio-rh-vagas-desktop.png` | print enviado pelo autor (painel de vagas do RH), 1920 px de largura. Página inicial do TeamUp em desktop: bloco Projetos (moldura de notebook) e topo do caso. Largura e altura reais vão em `ImagemArquivo`. |
| `teamup/inicio-vagas-celular.png` | print enviado pelo autor (vagas no celular), 1170 por 2532 px. Página inicial do TeamUp em celular: sobreposto ao canto inferior direito no bloco Projetos (moldura de celular). Não aparece no topo do caso nem na galeria. |
| `og/inicio.png`, `og/teamup.png`, `og/inventario-patrimonial.png`, `og/gestao-de-gastos.png` | prévias de compartilhamento (§6), 1200 por 630, texto sobre fundo escuro com tokens do tema, sem imagem de terceiros. Método e textos: "Prévias e ícone" abaixo. |

Fora de `public/` (não publicado):

| Arquivo | Origem e uso |
|---|---|
| `frontend/assets-fonte/ada-lovelace-original.<ext>` | original em domínio público (Wikimedia Commons), insumo do recorte e registro da procedência. Fica versionado, mas fora de `public/`, então não vai ao `out/` nem ao GitHub Pages. Motivo: o arquivo de alta resolução não é usado pelo site e pesaria na publicação (RNF-04). Alternativa descartada: mantê-lo em `public/imagens/`, que o publicaria. A pasta `assets-fonte/` não é lida por nenhum código nem pelo `lint`. |

Prévias e ícone (sem dependência nova no projeto, RNF-10 e regra do §1):
- Método das prévias: script local de uso único, guardado fora do repositório (nada dele entra em `frontend/` nem no `package.json`), em Python com Pillow, usando a fonte Montserrat (licença livre, SIL OFL, baixada do Google Fonts para a máquina do autor). Saída: quatro PNG de 1200 por 630 px em `public/imagens/og/`. Só os PNG entram no repositório.
- Composição comum: fundo `#2D2D37`; filete horizontal de 1 px em cerca de `#42424D` a 560 px do topo; margem de 80 px; texto alinhado à esquerda; linha principal em Montserrat Medium 84 px na tinta `#F3F3EF`; linhas secundárias em Montserrat Regular 36 px no cinza esmaecido de cerca de `#A7A7A9`; rodapé em Montserrat Regular 28 px na tinta esmaecida, na base. Sem acento, logotipo, foto nem imagem de terceiros.
- Textos exatos por imagem (iguais nos dois idiomas, porque cada rota tem uma só imagem; só fatos dos requisitos, sem número, sem telefone, sem travessão nem meia-risca):

| Arquivo | Linha principal | Linhas secundárias | Rodapé |
|---|---|---|---|
| `inicio.png` | Marcos Milezarek | `Java · Spring Boot · React · MySQL` | `marcosmilezarek.github.io/portfolio` |
| `teamup.png` | TeamUp | `Java 21 · Spring Boot · React · MySQL` | Marcos Milezarek |
| `inventario-patrimonial.png` | Inventário Patrimonial | `Asset Inventory` e `Java · React · MySQL` | Marcos Milezarek |
| `gestao-de-gastos.png` | Gestão de Gastos | `Family Expense Management` e `FastAPI · React · MySQL` | Marcos Milezarek |

- Ícone: `public/icone.svg` escrito à mão (sem ferramenta de geração): `viewBox="0 0 64 64"`, retângulo de fundo `#2D2D37` e monograma "MM" em `path` com traço `#F3F3EF` de 4 px (sem `<text>`, para não depender de fonte). Sem script.
- Conferência: os cinco arquivos existem, os PNG têm 1200 por 630 px e o texto de cada imagem é exatamente o da tabela acima.

Reservados (aparecem como `EspacoReservado` até existirem; o nome previsto vale para quando chegarem):

| Item | Rótulo visível PT | Arquivo previsto |
|---|---|---|
| Foto do Marcos (só Contato; a do Sobre já existe, `marcos-recorte.webp`) | "Foto do Marcos: a enviar" | `marcos-recorte.webp` (a mesma da seção Sobre) quando Contato passar a usá-la |
| Página inicial do Inventário Patrimonial (Projetos e topo do caso) | "Print da página inicial do Inventário Patrimonial: a enviar" | `inventario-patrimonial/pagina-inicial-desktop.png` |
| Página inicial da Gestão de Gastos (Projetos e topo do caso) | "Print da página inicial da Gestão de Gastos: a enviar" | `gestao-de-gastos/pagina-inicial-mobile.png` |
| Galerias do Patrimonial e do Gastos | "Print do Inventário Patrimonial: a enviar" e "Print da Gestão de Gastos: a enviar" | sem nome ainda |
| Currículo em PDF | "Currículo em PDF: em breve" | `public/curriculo/marcos-milezarek-curriculo-pt.pdf` (só português, sem telefone) |

Regras:
- Os rótulos em EN são tradução fiel e vivem no `conteudo/`; nunca imagem de banco nem inventada.
- A procedência de todas as imagens fica registrada (CA-87): reais do TeamUp (repositório público do próprio autor para os quatro da galeria; prints enviados pelo autor para os dois da página inicial do TeamUp), Ada (domínio público) e as de prévia (próprias).
- O recorte de Ada fica encostado na borda direita da janela (RF-10): o contêiner do retrato vai até a borda, sem margem lateral, e a imagem tem `object-position` à direita.
- O crédito de Ada vive em dois lugares: `alt` (PT e EN, com "Chalon", "1840" e "domínio público" / "public domain") em `conteudo/inicio/hero.ts` e o arquivo de procedência. Nenhum texto visível o repete (CA-10).
- Item de galeria de `Caso` e foto aceitam arquivo ou reservado (§3). O currículo é governado por uma propriedade `arquivo: string | null` em `conteudo/inicio/contato.ts`: `null` mostra o espaço reservado desativado; com valor, vira `a` com `download`. Alternativa descartada: checar a existência do arquivo no build, que esconde o estado e dificulta a revisão. Regra de revisão: `arquivo` preenchido exige o PDF em `public/curriculo/`.
- Antes de usar um print do TeamUp, abrir o arquivo e conferir que não mostra dado pessoal real.

## §9 Riscos

| Risco | Efeito | Tratamento |
|---|---|---|
| Next 16, Tailwind 4 e GSAP 3.13 mudam APIs entre versões | código que não compila ou comportamento diferente | ler a documentação da versão instalada antes de usar opção, plugin ou função; registrar versões resolvidas |
| `global-not-found` é experimental | build falha ou 404 sem estilo | fallback `public/404.html` (§4) |
| `next/image` não receber `basePath` com `unoptimized` | imagens 404 em produção | conferência do `out/` no primeiro uso (§4); CA-79 |
| Troca PT/EN com carga completa | recria Lenis e GSAP; salto visual | aceito (§2); Carregamento não repete (flag de sessão) |
| Título revelado por linha pisca ao carregar (texto visível, depois escondido, depois revelado) | pior primeira impressão em revisita | o Carregamento cobre a primeira visita; se a revisão achar o piscar, a revelação passa a esconder via CSS desde o HTML (atributo no `<html>`) |
| Lenis, ScrollTrigger e `position: sticky` juntos | marcadores fora de posição após troca de rota ou redimensionamento | ancestrais de sticky sem `overflow` diferente de `visible` ou `clip`; `ScrollTrigger.refresh()` após troca de rota e após `document.fonts.ready` |
| Desempenho móvel (RNF-04): PNG de Ada e JavaScript do GSAP | nota de Desempenho abaixo de 90 | `priority` só no retrato; recorte até 2400 px e abaixo de 1,5 MB; fontes `display: swap`; demais imagens com carregamento tardio |
| Fontes do Google baixadas no build | build sem rede falha | CI tem rede; para build offline, trocar para `next/font/local` com os mesmos arquivos (mesma licença livre) |
| Destaque (`#BFFFA3`) sobre fundo claro (1,01:1) | texto ou marcador some | sobre o claro vale `--cor-acento-texto` (`#4C6641`) e o botão principal inverte para preto com texto destaque (§7; front.md §1) |
| Prints, foto e PDF ainda não existem | casos com espaços reservados (G-04) | tipos aceitam arquivo ou reservado (§3); troca é só de conteúdo |
| `sessionStorage` indisponível (modo restrito) | exceção em Carregamento e transição | todo acesso em `try/catch`; sem ele, o Carregamento roda e a transição não anima |
| Rótulos de diagramas e fatos técnicos errados | afirmação falsa no site (RNF-05) | rótulos e descrições vêm do RF-57 e dos textos fixados em front.md §9, conferidos com o repositório público do TeamUp; a implantação do TeamUp mostra só VPS própria com Linux, Nginx e `git pull`, sem Docker. O item "deploy próprio" do O que vem (front.md §5.5) vale para os três sistemas: "VPS própria com Linux; Docker onde o projeto usa" |
| Ferramenta de migração de dados na lista da Gestão de Gastos | RF-68 e RF-27 (revisão 2) não a citam | o conteúdo segue os requisitos, não o protótipo no Figma, que ainda pode mostrá-la |

Varreduras de conferência (comandos de leitura, rodados em `frontend/`):
- travessão e meia-risca: busca pelos caracteres U+2014 e U+2013 em `out/**/*.html`, nos arquivos de texto próprios do projeto (por exemplo `public/imagens/ada-lovelace-procedencia.txt`) e em `src/` deve voltar vazia; nunca em todo o `out/`, que inclui código de terceiros fora do controle do projeto (CA-89);
- número do WhatsApp: `grep -rn 5554981613303 src` só em `conteudo/navegacao.ts`; em `out/`, só dentro de `href`;
- `grep -rniE "montserrat|jetbrains" src` e `grep -rni alembic src` vazios;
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

## §11 Critérios técnicos de pronto por área

Valem para toda área, além do critério da linha: validação bruta com saída 0 (§1), nenhum texto visível fixo em componente, nenhum travessão nem meia-risca, nenhum segredo. A coluna "Ordem" remete aos passos do mapa de arquivos (§2).

| Área (ordem) | Critério técnico |
|---|---|
| Projeto base (1) | gerador rodado como no §1; `next.config.ts` como no §4; `lenis` e `gsap` instalados; `out/index.html` existe após o build; sem arquivo de instruções, README nem imagem de exemplo; versões resolvidas conferidas no `package-lock.json`. |
| Tema (2) | variáveis, utilitários e regras de front.md §1 existem; fontes por `next/font`; `grep -rniE "montserrat|jetbrains" src` vazio. |
| Idioma e componentes comuns (3) | `lib/idioma.ts` com as assinaturas do §3; `Botao` e `EspacoReservado` com as props de front.md §3; `EspacoReservado` expõe o rótulo a leitores de tela. |
| Moldura (4) | `Moldura` com as props e proporções de front.md §3; aceita `data-print-alvo`. |
| Movimento e contrato da transição (5) | provedor, utilitários e sinal de carregamento de front.md §2; contrato de front.md §8 (guardar, ler, limpar) sem quebrar sem `sessionStorage`; com redução de movimento, Lenis não é criado. |
| Layouts, 404 e metadados do site (6) | `src/app/layout.tsx` removido; `lang` `pt-BR` e `en`; `global-not-found.tsx` gera `out/404.html`; metadados do §6 por idioma. |
| Páginas (7) | as duas páginas renderizam `PaginaInicial` com o idioma certo; `out/index.html` e `out/en/index.html` existem. |
| Cabeçalho, menu, rodapé e carregamento (8) | front.md §4: menu por teclado, Esc, foco devolvido, WhatsApp só no `href` de `navegacao.ts`; front.md §5.10: contador e barra por CSS desde o HTML, sem depender de hidratação. |
| Diagramas e ilustrações (9 e 10) | contrato de front.md §9: sem `img`, `title` e `desc` em PT e EN, duas variantes, só variáveis de tema. |
| Seções da página inicial (11) | a seção de front.md §5 com os textos exatos dos requisitos, PT e EN, o tom e o `id` de §5.8 e o comportamento de movimento reduzido descrito; em Como eu trabalho, ilustrações fora de foco só com `opacity` e presentes na árvore de acessibilidade (front.md §5.4). |
| Tom do cabeçalho (12) | front.md §7: cabeçalho troca de tom ao cruzar a borda, instantâneo com redução de movimento. |
| Montagem da página inicial (13) | ordem, `id` e tom de front.md §5.8; Cabecalho, Rodape e Carregamento nos dois layouts; `TomDaRolagem` montado. |
| Casos (14 e 15) | tipo `Caso` do §3; textos e fatos dos requisitos; Patrimonial sem link e sem número na fase 2; TeamUp com a galeria de quatro arquivos de imagem distintos, o topo com um quinto arquivo (`inicio-rh-vagas-desktop.png`) e `diagrama`. |
| Página de caso, abertura e rotas (16 a 18) | front.md §6 e §8; três slugs gerados em cada idioma, slug inexistente sem página; metadados próprios por caso; abertura medida com a rolagem forçada ao topo e testada com Projetos rolado até o fim (front.md §8, CA-51). |
| Imagens (19) | arquivos e nomes do §8; original de Ada em `assets-fonte/`, fora de `public/`; procedência registrada. |
| Prévias e ícone (20) | `public/imagens/og/*.png` (1200 por 630) com os textos do §8 e `public/icone.svg`. |
| Publicação (21) | `publicar.yml` como no §5. |
