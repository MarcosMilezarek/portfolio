# Requisitos: portfólio de Marcos Milezarek, versão 1

## Objetivo

Publicar o portfólio profissional de Marcos Milezarek (desenvolvedor full-stack, Java e React, Erechim/RS) para dois leitores: recrutador técnico e cliente de freela. Em segundos o leitor entende quem ele é e o que resolve, vê três projetos reais contados como caso e chega ao contato sem procurar. O site apresenta só fatos comprovados (currículo e repositórios), em português e em inglês, com o mesmo conteúdo nos dois idiomas.

## Escopo

Versão 1 inclui os itens abaixo; os requisitos com texto revisado trazem `Versão: 2`:

- Página inicial com onze blocos em ordem fixa: Carregamento, Cabeçalho e menu, Hero, Sobre, Projetos, Como eu trabalho, O que vem em cada sistema, Trajetória, Perguntas, Contato, Rodapé.
- Troca de tom do fundo e do cabeçalho durante a rolagem.
- Transição da página inicial para a página de caso, expandindo o print do projeto até o topo do caso.
- Três páginas de caso: TeamUp, Inventário Patrimonial e Gestão de Gastos.
- Português (idioma padrão) e inglês, com alternador.
- Site estático publicado no GitHub Pages, por GitHub Actions.

## Fora de escopo

- Formulário de contato, domínio próprio, newsletter e agendamento de ligação ou reunião.
- Número de telefone escrito em qualquer lugar do site (tela, texto alternativo, PDF do currículo): o número só existe no destino do link do WhatsApp.
- Link para a demo hospedada do TeamUp.
- Link para o repositório do Inventário Patrimonial (repositório privado).
- Depoimentos, clientes, métricas de impacto além das declaradas no RF-62, número de usuários além dos 5 da fase 1 do Patrimonial.
- Menção a repositórios privados que não fazem parte do portfólio.
- Escolha de identidade visual (acento, fontes, grid): é decidida no protótipo, não neste documento.

## Convenções

- Cada RF traz `Versão: 1` ou `Versão: 2` e é atômico. A marca indica a revisão do texto, não a entrega: todos os RFs valem na primeira publicação do site. Cada CA indica o RF que verifica; CA com texto revisado traz `Versão: 2` ao fim, e CA sem marca vale `Versão: 1`. RF ou CA removido mantém o id e aparece como "Removido na versão 2", com o motivo.
- Tom claro ou escuro de um bloco refere-se ao fundo do bloco. Escuro: Hero, Projetos, O que vem em cada sistema, Perguntas, Rodapé. Claro: Sobre, Como eu trabalho, Trajetória, Contato.
- Textos em PT são a fonte; EN é tradução do mesmo conteúdo (ver Idiomas).
- Rótulos de projeto usam `/` como separador.
- "Espaço reservado" é um bloco visível, com borda ou fundo distinto e rótulo textual do que falta (ex.: "Foto do Marcos: a enviar"). Nunca imagem de banco ou inventada.
- Links externos permitidos: GitHub (perfil e repositórios), LinkedIn, `mailto:` do e-mail público, WhatsApp (`https://wa.me/5554981613303`) e o próprio site.

## Requisitos funcionais

### Cabeçalho e menu

- RF-01 Cabeçalho flutuante fixo no topo, visível durante toda a rolagem em todas as páginas (inicial e casos, PT e EN), com: logo MM, botão MENU, alternador PT/EN e botão "Vamos conversar" (EN: "Let's talk"). Versão: 1
- RF-02 O logo MM leva ao topo da página inicial do idioma atual. Versão: 1
- RF-03 O MENU abre um painel em tela cheia com os itens Início, Projetos, Sobre e Contato, o e-mail, o WhatsApp, o LinkedIn, o GitHub e o texto "Disponível para vagas e freelas" (EN: "Available for jobs and freelance work"), além do logo MM e do alternador PT/EN repetidos na barra superior do painel e do botão de fechar. O painel fecha por botão de fechar, pela tecla Esc e ao escolher um item de navegação. O item WhatsApp tem o rótulo "WhatsApp" e o destino `https://wa.me/5554981613303`; o número não aparece escrito na tela nem no texto alternativo. Versão: 2
- RF-04 Enquanto o painel está aberto, a rolagem da página atrás dele fica bloqueada, o foco do teclado fica contido no painel e, ao fechar, o foco volta ao botão MENU. Versão: 1
- RF-05 O botão "Vamos conversar" leva ao bloco Contato (na página de caso, à página inicial ancorada em Contato). Versão: 1
- RF-06 O cabeçalho não exibe escassez fabricada (contagem de vagas, prazo, "últimas vagas"). Versão: 1

Critérios de aceite:

- CA-01 (RF-01) Em 1440 e em 360 px de largura, em cada uma das 8 páginas (home e 3 casos, PT e EN), o cabeçalho tem os quatro elementos listados e permanece com a mesma posição na janela após rolar até o fim da página.
- CA-02 (RF-02) Clicar no logo MM em qualquer página navega para `/portfolio/` (PT) ou `/portfolio/en/` (EN), conforme o idioma, e posiciona no topo.
- CA-03 (RF-03) Ao ativar MENU, o painel ocupa 100% da janela e contém os itens do RF-03 e, além da barra superior do RF-03, nenhum outro item; Esc fecha o painel; clicar em "Projetos" fecha o painel e leva ao bloco Projetos; o item WhatsApp tem esse `href` e nenhum texto, `alt` ou nome acessível do painel contém os dígitos do número. Versão: 2
- CA-04 (RF-04) Com o painel aberto, Tab percorre só elementos do painel (nunca sai dele); a rolagem da página não muda de posição; ao fechar, `document.activeElement` é o botão MENU.
- CA-05 (RF-05) Clicar em "Vamos conversar" na home leva o bloco Contato ao topo da janela; em página de caso, navega para a home do mesmo idioma com o bloco Contato visível.
- CA-06 (RF-06) Inspeção de texto: o cabeçalho e o painel não contêm numerais de contagem, prazo ou expressões de urgência além do texto fixo do RF-03.

### Hero

- RF-07 O Hero (fundo escuro) exibe como título a frase "Do problema de negócio ao sistema funcionando." (EN: "From business problem to working system."). Versão: 1
- RF-08 Abaixo do título, uma linha com cargo e local: "Desenvolvedor full-stack, Java e React, Erechim/RS" (EN: "Full-stack developer, Java and React, Erechim, RS, Brazil"). Versão: 1
- RF-09 Dois botões: "Entrar em contato" (destaque no acento), que leva ao bloco Contato, e "Ver projetos", que leva ao bloco Projetos. Versão: 1
- RF-10 À direita, o recorte sem fundo do retrato de Ada Lovelace (aquarela de Alfred Edward Chalon, c. 1840, domínio público), figura sobre o fundo escuro, encostada na borda direita da janela. A imagem tem texto alternativo que inclui o crédito (autor, data aproximada e "domínio público"); não há legenda de crédito visível, e o mesmo crédito consta no arquivo de procedência das imagens. Versão: 2
- RF-11 Faixa inferior em fonte mono com o texto "Java · Spring Boot · React · MySQL · Python · Docker", sem selos coloridos, logotipos nem ícones. Versão: 1
- RF-12 Removido na versão 2: o cartão "Em desenvolvimento: Inventário Patrimonial" saiu do Hero por decisão do autor.

Critérios de aceite:

- CA-07 (RF-07) O Hero tem um único `h1` com o texto exato do RF-07 no idioma da página.
- CA-08 (RF-08) A linha de cargo e local contém "full-stack", "Java", "React" e "Erechim" e aparece depois do `h1` na ordem do documento.
- CA-09 (RF-09) Clicar em "Entrar em contato" posiciona o bloco Contato na janela; clicar em "Ver projetos" posiciona o bloco Projetos; ambos são alcançáveis por Tab, em ordem após o `h1`.
- CA-10 (RF-10) A imagem de Ada tem canal alfa (fundo transparente nos quatro cantos), borda direita da imagem coincidente com a borda direita da área visível (`documentElement.clientWidth`) em 1440 px, atributo `alt` que contém "Chalon", "1840" e "domínio público" (EN: "public domain"); nenhum texto visível do Hero contém "Chalon"; o arquivo de procedência registra autor, data aproximada e domínio público. Versão: 2
- CA-11 (RF-11) O texto da faixa é idêntico ao do RF-11, sem elementos de imagem dentro dela.
- CA-12 (RF-12) Removido na versão 2, junto com o RF-12.

### Sobre

- RF-13 O bloco Sobre (fundo claro) apresenta Marcos como técnico em informática em transição para desenvolvedor, com exatamente quatro tópicos, nesta ordem, cada um com um valor em destaque e um campo pequeno com os detalhes, e só estes, todos do currículo (fontes na seção "Fontes dos fatos exibidos"): (a) valor "Técnico em Informática", detalhes "Creral, desde jun/2024: suporte N1/N2 a cerca de 100 estações de trabalho" (EN: "IT Technician", "Creral, since Jun 2024: L1/L2 support for about 100 workstations"); (b) valor "Sistemas internos em Java, React e MySQL", detalhes "Sistema de auditoria patrimonial feito do zero na Creral" (EN: "Internal systems in Java, React and MySQL", "Asset audit system built from scratch at Creral"); (c) valor "Automações em Python", detalhes "Processos administrativos e integração entre sistemas internos" (EN: "Python automation", "Administrative processes and integration between internal systems"); (d) valor "Analista e Desenvolvedor de Sistemas", detalhes "IFRS Erechim, concluído em 2026" (EN: "Systems Analyst and Developer", "IFRS Erechim, completed in 2026"). Nenhum texto do bloco usa "previsto". Versão: 2
- RF-14 Removido na versão 2: nenhum dos quatro tópicos do Sobre tem número a animar, então a rolagem de dígitos deixou de valer.
- RF-15 O bloco exibe a foto do Marcos; enquanto a foto não existir, exibe espaço reservado rotulado "Foto do Marcos: a enviar". Versão: 1

Critérios de aceite:

- CA-13 (RF-13) O bloco contém quatro tópicos e nenhum outro, na ordem do RF-13; o valor e os detalhes de cada um coincidem com o texto do RF-13 no idioma da página; o valor de (d) é "Analista e Desenvolvedor de Sistemas" (EN: "Systems Analyst and Developer") e seus detalhes são "IFRS Erechim, concluído em 2026"; nenhum texto do bloco contém "previsto" nem afirma algo que a fonte indicada não sustente. Versão: 2
- CA-14 (RF-14) Removido na versão 2, junto com o RF-14.
- CA-15 (RF-15) Sem arquivo de foto, existe um elemento com o texto "Foto do Marcos: a enviar" e nenhuma imagem de pessoa; com o arquivo, a imagem tem `alt` não vazio e o espaço reservado desaparece.

### Projetos

- RF-16 O bloco Projetos (fundo escuro) é a seção principal. Tem título e um índice de três miniaturas (TeamUp, Inventário Patrimonial, Gestão de Gastos) presos à esquerda enquanto os prints passam à direita; o item do índice correspondente ao projeto em foco tem marcador no acento. Versão: 1
- RF-17 Cada projeto aparece com rótulo e nome: TeamUp com `[SISTEMA WEB] / [RH]`; Inventário Patrimonial com `[SISTEMA INTERNO] / [PATRIMÔNIO]`; Gestão de Gastos com `[MOBILE FIRST] / [FINANÇAS]`. Em EN os rótulos são traduzidos mantendo o formato `[TIPO] / [SETOR]`. Versão: 1
- RF-18 Os prints aparecem em mockup: notebook para TeamUp e Patrimonial, celular para Gestão de Gastos e para o print da lista de vagas abertas no celular do TeamUp (página inicial do projeto). Versão: 2
- RF-19 No bloco Projetos, o print do TeamUp é a página inicial do projeto, a página de vagas do RH no desktop (`inicio-rh-vagas-desktop.png`), em moldura de notebook, com a lista de vagas abertas no celular (`inicio-vagas-celular.png`) sobreposta em moldura de celular. Os quatro prints reais do repositório do TeamUp, nesta ordem: login, vagas do RH, currículo do candidato, vaga no celular, seguem na galeria do caso TeamUp (RF-58). Versão: 2
- RF-20 No bloco Projetos, Inventário Patrimonial e Gestão de Gastos usam espaços reservados para a página inicial de cada projeto, rotulados "Print da página inicial do Inventário Patrimonial: a enviar" e "Print da página inicial da Gestão de Gastos: a enviar", até os prints existirem. Versão: 2
- RF-21 Clicar no print do projeto leva à página do caso com a transição descrita em Transição para o caso. Cada print é um link com nome acessível "Ver caso: <projeto>"; quando o print é espaço reservado, o nome acessível do link contém o texto visível do espaço reservado (critério 2.5.3 da WCAG). Versão: 2
- RF-22 Após os três principais, uma lista curta de projetos secundários: Otimização Windows (ferramenta PowerShell para limpeza, manutenção e otimização de estações Windows) e API de tarefas (API REST em Java com JWT, Flyway e testes). Cada item tem uma frase e link para o repositório no GitHub (`otimizacao-windows`, `to-do-list`). Versão: 1
- RF-23 O único destino externo de cada projeto é o repositório no GitHub; nenhum link para hospedagem ou demo. Versão: 1

Critérios de aceite:

- CA-16 (RF-16) Em 1440 x 900, ao rolar o bloco, título e índice mantêm a mesma posição na janela enquanto o conteúdo à direita se move; o marcador no acento muda de item quando outro projeto ocupa o centro da janela.
- CA-17 (RF-17) Os três rótulos aparecem com o texto exato do RF-17 em PT; nenhum rótulo contém travessão ou meia-risca.
- CA-18 (RF-18) O print da lista de vagas no celular do TeamUp (`inicio-vagas-celular.png`) e o do Gestão de Gastos estão dentro de moldura de celular; os demais, dentro de moldura de notebook. Versão: 2
- CA-19 (RF-19) O bloco do TeamUp no Projetos usa 2 arquivos de imagem distintos, reais (largura natural maior que 0, `alt` não vazio, descrevendo a tela): `inicio-rh-vagas-desktop.png` em moldura de notebook e, sobreposto, `inicio-vagas-celular.png` em moldura de celular; a imagem de login não aparece neste bloco; a galeria do caso TeamUp mantém os quatro prints (CA-58). Versão: 2
- CA-20 (RF-20) No bloco Projetos existem exatamente dois espaços reservados com os textos exatos do RF-20 e nenhuma imagem para esses projetos; quando o arquivo passa a existir, o espaço dá lugar à imagem. Versão: 2
- CA-21 (RF-21) Clicar no print do Gestão de Gastos navega para `/portfolio/projetos/gestao-de-gastos/`; Tab alcança o print e Enter ativa o mesmo destino; no print que é espaço reservado, o nome acessível do link contém o texto visível do espaço reservado. Versão: 2
- CA-22 (RF-22) A lista tem exatamente dois itens, cada um com uma frase e um link cujo `href` é o repositório correspondente em `github.com/MarcosMilezarek/`.
- CA-23 (RF-23) Varredura dos `href` externos dentro do bloco: todos começam com `https://github.com/MarcosMilezarek/`; nenhum contém `duckdns` ou outro domínio de demo; não há link para o repositório do Patrimonial.

### Como eu trabalho

- RF-24 O bloco (fundo claro) lista quatro etapas numeradas: 01 Levantamento de requisitos, 02 Modelagem (UML e arquitetura), 03 Construção com testes e CI, 04 Deploy e entrega. Versão: 1
- RF-25 O fluxo das quatro etapas é um componente animado próprio (não imagem): uma etapa por vez fica em foco, conforme a rolagem, e acende; a etapa em foco aparece com tinta cheia e marcador; as outras ficam esmaecidas, mas legíveis (contraste mínimo de 4,5:1). Com `prefers-reduced-motion`, as quatro etapas aparecem com tinta cheia e as ilustrações do RF-81 ficam visíveis, sem animação. Versão: 2
- RF-26 O diagrama de arquitetura simplificada do TeamUp é um componente desenhado (não imagem, sem elemento `img`), exibido na ilustração da etapa 02 (RF-81), com descrição acessível que cita os componentes e as relações entre eles e a legenda "Arquitetura do TeamUp" (EN: "TeamUp architecture"). Versão: 2
- RF-81 Cada uma das quatro etapas tem uma ilustração própria, desenhada em estilo de diagrama UML (caixas nomeadas, relações por linhas ou setas e rótulos), como componente desenhado (sem `img` e sem arquivo de imagem), com descrição acessível; a da etapa 02 é o diagrama de arquitetura do RF-26. Versão: 2

Critérios de aceite:

- CA-24 (RF-24) O bloco tem quatro itens com os números e títulos exatos do RF-24, nessa ordem.
- CA-25 (RF-25) Para cada posição de rolagem testada (uma por etapa), exatamente uma etapa tem o estado "em foco" (marcador presente) e as demais não; o contraste de cada etapa esmaecida é de pelo menos 4,5:1. Com redução de movimento, as quatro etapas têm o mesmo estilo de tinta cheia, não há transição CSS ou JS aplicada e as quatro ilustrações estão visíveis. Versão: 2
- CA-26 (RF-26) O diagrama de arquitetura não contém elemento `img`; tem descrição acessível (`aria-label` ou texto equivalente) com mais de 30 caracteres que nomeia os componentes e as relações; a legenda "Arquitetura do TeamUp" está presente; está dentro da ilustração da etapa 02. Versão: 2
- CA-90 (RF-81) Cada uma das quatro ilustrações é composta de caixas nomeadas e relações rotuladas, sem elemento `img` nem imagem de arquivo. Com animação, a ilustração da etapa em foco está visível e as quatro existem no documento com descrição acessível não vazia. Com redução de movimento emulada, as quatro estão visíveis e nenhuma animação está em curso. Versão: 2

### O que vem em cada sistema

- RF-27 O bloco é uma grade de 3 colunas por 2 linhas em 1440 px, com seis itens, cada um com rótulo em fonte mono e uma frase: testes (JUnit 5, Mockito, MockMvc, pytest, Vitest); CI no GitHub Actions; migrações versionadas (Flyway); segurança (Spring Security, JWT, BCrypt); deploy próprio ("VPS própria com Linux; Docker onde o projeto usa", EN: "own VPS with Linux; Docker where the project uses it"); documentação de requisitos e arquitetura (UML). Versão: 2
- RF-28 O tom do bloco segue a alternância definida em Tom do fundo e do cabeçalho (escuro). Cada frase cita apenas tecnologias presentes na lista acima. Versão: 1

Critérios de aceite:

- CA-27 (RF-27) Em 1440 px há seis itens dispostos em 3 colunas e 2 linhas; cada item tem rótulo e uma frase; os rótulos e tecnologias coincidem com o RF-27.
- CA-28 (RF-28) O texto do bloco não contém nome de tecnologia fora da lista do RF-27; o fundo do bloco é escuro.

### Trajetória

- RF-29 O bloco (fundo claro) mostra a trajetória em dois grupos, cada um com título, nesta ordem: "Experiência profissional" (EN: "Professional experience") e "Formação" (EN: "Education"). Experiência profissional, nesta ordem: Técnico em Informática, Creral, jun/2024 a atual; Monitor de Informática, Instituto Mix, jun/2023 a jan/2024. Formação, nesta ordem: Análise e Desenvolvimento de Sistemas, IFRS Erechim, jan/2024 a dez/2026 (concluída); Técnico em Informática, IFRS, 2021 a 2023. Versão: 2
- RF-30 "Atual" na entrada da Creral e "concluída" na de ADS aparecem como texto (EN: "present" e "completed"), não só como estilo. Nenhuma entrada usa "previsto". Versão: 1

Critérios de aceite:

- CA-29 (RF-29) O bloco tem dois grupos com os títulos do RF-29, na ordem dada; cada grupo tem duas entradas com cargo ou curso, instituição e período exatamente como no RF-29, na ordem dada, e nenhuma entrada aparece fora do seu grupo. Versão: 2
- CA-30 (RF-30) A entrada da Creral contém "atual" e a de ADS contém "concluída" e não contém "previsto" (EN: "present", "completed").

### Perguntas

- RF-31 O bloco (fundo escuro) é uma sanfona com cinco perguntas: que vaga procura; trabalha remoto; aceita freela; por que o Patrimonial não tem link; idiomas. Versão: 1
- RF-32 Cada pergunta é um botão com `aria-expanded`, operável por Enter e Espaço; abrir uma pergunta revela a resposta; todas começam fechadas. Versão: 1
- RF-33 Respostas: (a) vaga procurada: Java júnior, back-end ou full-stack; (b) aceita freela: sim; (c) Patrimonial sem link: repositório privado, por ser sistema interno de empregador; (d) idiomas: português nativo, inglês intermediário; (e) trabalha remoto: "Sim. Trabalho remoto, híbrido ou presencial; estou em Erechim (RS) e disposto a me mudar." (EN: "Yes. I work remotely, hybrid or on-site; I'm based in Erechim, Brazil, and open to relocating."). Nenhuma resposta afirma algo ausente do currículo ou de resposta do autor. Versão: 2

Critérios de aceite:

- CA-31 (RF-31) O bloco contém cinco botões de pergunta com os assuntos do RF-31.
- CA-32 (RF-32) No estado inicial os cinco têm `aria-expanded="false"`; Enter ou Espaço em um botão o põe em `true` e torna a resposta visível; nova ativação fecha.
- CA-33 (RF-33) Os textos das respostas (a) a (e) correspondem ao RF-33; a resposta (e) é exatamente o texto do RF-33 no idioma da página.

### Contato

- RF-34 O bloco (fundo claro) tem o título "Vamos conversar." (EN: "Let's talk.") e quatro contatos: e-mail `marcosmilezarek@gmail.com` (`mailto:`), WhatsApp (rótulo "WhatsApp", destino `https://wa.me/5554981613303`, sem o número escrito na tela nem no texto alternativo), LinkedIn `linkedin.com/in/marcosmilezarek` e GitHub `github.com/MarcosMilezarek`. Versão: 2
- RF-35 O botão principal, no acento, abre o e-mail (`mailto:`). Versão: 1
- RF-36 Há um botão para baixar o currículo em PDF, somente a versão em português e sem telefone, também na página em inglês, com o rótulo indicando que o PDF está em português. Versão: 1
- RF-37 Enquanto o PDF não existir no site, o botão do currículo aparece como espaço reservado rotulado ("Currículo em PDF: em breve"), sem `href`, sem destino que gere erro 404 e marcado como desativado para tecnologias assistivas. Quando o PDF existir, o botão vira link de download. Versão: 1
- RF-38 O bloco exibe a foto do Marcos; enquanto não existir, espaço reservado rotulado "Foto do Marcos: a enviar". Versão: 1
- RF-39 O bloco não tem formulário, campo de agendamento nem número de telefone escrito (o número só existe no `href` do WhatsApp). Versão: 2

Critérios de aceite:

- CA-34 (RF-34) O bloco contém os quatro `href` esperados (`mailto:marcosmilezarek@gmail.com`, `https://wa.me/5554981613303`, `https://www.linkedin.com/in/marcosmilezarek`, `https://github.com/MarcosMilezarek`); o link do WhatsApp tem o rótulo "WhatsApp" e nenhum texto visível, `alt` ou nome acessível do bloco contém os dígitos do número. Versão: 2
- CA-35 (RF-35) O botão principal tem `href` `mailto:marcosmilezarek@gmail.com` e usa o acento.
- CA-36 (RF-36) Na página em inglês, o botão do currículo existe e seu rótulo contém "Portuguese" ou equivalente; o PDF servido (quando existir) não contém o texto "98161".
- CA-37 (RF-37) Sem o PDF no site, o elemento do currículo não é `a` com `href`, tem `aria-disabled="true"` e rastreamento de links do build não encontra link quebrado; com o PDF, é `a` com atributo `download` e a requisição ao arquivo retorna 200.
- CA-38 (RF-38) Mesmo critério de CA-15, aplicado a este bloco.
- CA-39 (RF-39) A página inicial não contém `form`, `input` de texto, nem a sequência de telefone "(54) 98161", "98161-3303" ou "5554981613303" em texto visível, `alt`, `aria-label` ou `title` (o número aparece só dentro do `href` do WhatsApp), nem as palavras "agendar" ou "schedule a call". Versão: 2

### Rodapé

- RF-40 O rodapé (fundo escuro) tem links de navegação (Início, Projetos, Sobre, Contato), contatos (e-mail, WhatsApp, LinkedIn, GitHub, com os mesmos rótulos e destinos do RF-34) e o alternador PT/EN. Versão: 2
- RF-41 Ao fim do rodapé aparece "Milezarek" em corpo gigante, cortado pela borda inferior da janela. Versão: 1
- RF-42 O rodapé não tem campo de inscrição, newsletter nem número de telefone escrito. Versão: 2

Critérios de aceite:

- CA-40 (RF-40) O rodapé contém os quatro links de navegação, os quatro contatos e o alternador, e todos funcionam. Versão: 2
- CA-41 (RF-41) O texto "Milezarek" está no rodapé com altura renderizada maior que a visível (parte cortada), em 1440 e em 360 px; o texto continua legível pelo nome acessível (`aria-label` ou texto real).
- CA-42 (RF-42) O rodapé não contém `form`, `input` nem as palavras "newsletter" e "inscreva", e nenhuma sequência de telefone em texto visível, `alt`, `aria-label` ou `title`. Versão: 2

### Carregamento

- RF-43 Ao abrir o site, antes do conteúdo, aparece a tela de carregamento com o monograma MM e um contador em fonte mono que vai de 0 a 100, com duração total menor que 1 s. Versão: 1
- RF-44 A tela aparece uma única vez por visita (sessão do navegador), na primeira página aberta, qualquer que seja ela (home ou caso, PT ou EN): ao navegar entre páginas ou ao recarregar na mesma sessão, não reaparece. Versão: 1
- RF-45 Com `prefers-reduced-motion: reduce`, a tela de carregamento não aparece. Versão: 1
- RF-46 O conteúdo da página está no HTML estático e permanece acessível a leitores de tela e a mecanismos de busca, mesmo sem a execução da tela de carregamento. Versão: 1

Critérios de aceite:

- CA-43 (RF-43) Numa visita nova, a tela de carregamento exibe "MM" e o contador; o intervalo entre o primeiro quadro e a remoção da tela é menor que 1000 ms; o contador termina em 100. A medição vale em rede e CPU sem limitação. Versão: 2
- CA-44 (RF-44) Na mesma sessão, ao navegar para um caso e voltar, ou ao recarregar, a tela não é exibida; numa nova sessão, é exibida de novo. Abrindo diretamente uma página de caso numa visita nova, a tela é exibida nela e não reaparece ao ir para a home.
- CA-45 (RF-45) Com redução de movimento emulada, nenhum elemento da tela de carregamento é exibido em nenhum quadro.
- CA-46 (RF-46) O HTML da página inicial, sem executar JavaScript, contém o `h1` do Hero e os textos dos onze blocos; a tela de carregamento não bloqueia o foco do teclado após sua remoção.

### Tom do fundo e do cabeçalho

- RF-47 Os blocos da página inicial alternam o tom do fundo na ordem: Hero escuro, Sobre claro, Projetos escuro, Como eu trabalho claro, O que vem em cada sistema escuro, Trajetória claro, Perguntas escuro, Contato claro, Rodapé escuro. Versão: 2
- RF-48 Durante a rolagem, o fundo muda de tom ao passar de um bloco para o seguinte, com transição de duração máxima de 400 ms ou por corte direto na fronteira entre blocos. Versão: 1
- RF-49 O cabeçalho flutuante troca de tom (texto e botões) para manter contraste com o fundo que está sob ele: texto claro sobre bloco escuro e texto escuro sobre bloco claro. A troca ocorre quando a fronteira entre dois blocos cruza a borda inferior do cabeçalho. Versão: 1
- RF-50 Com `prefers-reduced-motion`, as trocas de tom do fundo e do cabeçalho ocorrem sem transição (instantâneas). Versão: 1

Critérios de aceite:

- CA-47 (RF-47) Percorrendo a página, a cor de fundo calculada de cada bloco corresponde ao tom do RF-47 (luminância relativa menor que 0,2 para escuro; maior que 0,6 para claro).
- CA-48 (RF-48) Entre duas posições de rolagem, uma em cada lado de uma fronteira de blocos, o tom calculado do fundo visível muda; a duração da transição (se houver) é no máximo 400 ms.
- CA-49 (RF-49) Em cada bloco, o contraste entre o texto do cabeçalho e o fundo sob ele é de pelo menos 4,5:1, nas posições de rolagem logo antes e logo depois de cada fronteira.
- CA-50 (RF-50) Com redução de movimento, a duração calculada de qualquer transição de fundo ou de cabeçalho é 0.

### Transição para o caso

- RF-51 Ao clicar no print de um projeto no bloco Projetos, a imagem do print em foco se expande, partindo da sua posição e tamanho na tela, até ocupar a área do topo da página do caso, que é onde o mesmo print está posicionado nela. Ao fim da expansão, a página do caso está completa e interativa. Versão: 1
- RF-52 No acesso direto à página do caso (digitando ou colando o endereço, recarregando a página, vindo de busca ou de link externo), não há expansão: a página do caso abre já com o print no topo. Versão: 1
- RF-53 Com `prefers-reduced-motion`, a navegação do clique ocorre sem expansão (troca direta de página). Versão: 1
- RF-54 Se o print do projeto for espaço reservado (Patrimonial e Gastos, enquanto não houver imagem), a transição parte do espaço reservado e termina no espaço reservado equivalente no topo do caso. Versão: 1
- RF-55 A navegação para o caso é um link real, funcional por teclado (Enter) e, se a transição não puder executar, a página do caso ainda abre normalmente. Versão: 1

Critérios de aceite:

- CA-51 (RF-51) Ao clicar no print do TeamUp em 1440 x 900, o retângulo do elemento animado começa com o retângulo do print e termina, em até 1,5 s, com o retângulo do print do topo do caso (diferença menor que 2 px), e as duas imagens são o arquivo `inicio-rh-vagas-desktop.png`; a URL final é `/portfolio/projetos/teamup/`. Versão: 2
- CA-52 (RF-52) Abrir `/portfolio/projetos/teamup/` diretamente renderiza o print no topo sem que nenhuma animação de expansão seja executada (nenhuma animação em curso no primeiro quadro).
- CA-53 (RF-53) Com redução de movimento emulada, clicar no print navega e nenhuma animação de expansão é executada.
- CA-54 (RF-54) Clicar no espaço reservado do Patrimonial leva à página do caso, onde o espaço reservado equivalente está no topo, sem imagem inventada.
- CA-55 (RF-55) Com JavaScript da transição desativado, o clique ou Enter no print abre a página do caso (HTTP 200).

### Caso TeamUp

- RF-56 A página do caso TeamUp, em `/projetos/teamup/` (EN: `/en/projetos/teamup/`), tem: o rótulo `[SISTEMA WEB] / [RH]`, o nome, no topo o print da página de vagas do RH no desktop (`inicio-rh-vagas-desktop.png`, o mesmo do bloco Projetos), o problema que resolve, o que foi construído, o que foi difícil, as tecnologias e o link para o GitHub. Versão: 2
- RF-57 O conteúdo declara, em frases concretas e sem adjetivos vazios: plataforma web de recrutamento e seleção, TCC de ADS no IFRS Erechim; triagem de currículos por IA via OpenRouter com nota de aderência como recomendação e decisão sempre humana; notificações em tempo real; API REST com JWT e BCrypt; 9 migrações Flyway; testes unitários e de integração (JUnit 5, Mockito, MockMvc); CI no GitHub Actions; modelagem UML com requisitos de uma empresa real; Java 21, Spring Boot, Spring Security, JPA, MySQL e React. Versão: 1
- RF-58 A página mostra, na galeria do caso, os quatro prints reais (login, vagas do RH, currículo do candidato, vaga no celular), cada um com texto alternativo, e, numa seção Arquitetura, o diagrama de arquitetura simplificada como componente desenhado (sem `img`), com descrição acessível dos componentes e das relações (mais de 30 caracteres) e a legenda "Arquitetura do TeamUp". Versão: 2
- RF-59 O único link externo do caso é o repositório `github.com/MarcosMilezarek/ProjetoIntegrador-ADS2026`; não há link para a demo hospedada. Versão: 1
- RF-60 A página tem o link "Voltar aos projetos" para o bloco Projetos da página inicial do mesmo idioma e o cabeçalho do RF-01. Versão: 1

Critérios de aceite:

- CA-56 (RF-56) A página tem `h1` com o nome, o rótulo exato, e seções identificáveis de problema, construção, desafio e tecnologias, cada uma com texto; o print no topo é `inicio-rh-vagas-desktop.png`, a mesma imagem do bloco Projetos. Versão: 2
- CA-57 (RF-57) O texto da página contém cada afirmação listada no RF-57 e nenhum número ausente do currículo ou do repositório (ex.: sem contagem de usuários).
- CA-58 (RF-58) A página usa 5 arquivos de imagem distintos, todos com `alt` não vazio (o print do topo, `inicio-rh-vagas-desktop.png`, mais os 4 da galeria); na seção Arquitetura o diagrama não contém elemento `img`, tem descrição acessível com mais de 30 caracteres e a legenda do RF-58. Versão: 2
- CA-59 (RF-59) O único `href` que sai do site, além dos do cabeçalho e rodapé, é o do repositório do RF-59; nenhum `href` contém `duckdns`.
- CA-60 (RF-60) O link "Voltar aos projetos" leva a `/portfolio/#projetos` (EN: `/portfolio/en/#projetos`) e o bloco Projetos fica visível.

### Caso Inventário Patrimonial

- RF-61 A página do caso, em `/projetos/inventario-patrimonial/` (EN: `/en/projetos/inventario-patrimonial/`), tem o rótulo `[SISTEMA INTERNO] / [PATRIMÔNIO]`, o nome, e o caso contado em duas fases. Versão: 2
- RF-62 Fase 1, rotulada "em uso": sistema de auditoria patrimonial feito do zero na Creral (Java, React, MySQL), que integra a base de bens do ERP e normaliza dados incompatíveis no status de cada item; usado por 5 pessoas para auditar cerca de 10 mil itens; a auditoria passou de no mínimo 3 meses (em papel) para cerca de 1 semana. Versão: 1
- RF-63 Fase 2, rotulada "em desenvolvimento": Inventário Patrimonial completo para as 8 empresas do grupo, com entrada por XML da NF-e, etiqueta QR, transferências, cessão, manutenção e relatórios. A página não afirma que a fase 2 está em produção e não atribui à fase 2 nenhum dos números da fase 1. Versão: 1
- RF-64 A página mostra, no topo, espaço reservado rotulado para o print da página inicial ("Print da página inicial do Inventário Patrimonial: a enviar"), sem imagem inventada. Versão: 2
- RF-65 A página não tem botão nem link para repositório, e explica, em uma frase, que o repositório é privado por se tratar de sistema interno. Versão: 1
- RF-66 A página tem "Voltar aos projetos" e o cabeçalho do RF-01. Versão: 1

Critérios de aceite:

- CA-61 (RF-61) A página tem `h1`, o rótulo exato e dois blocos identificados como fase 1 e fase 2.
- CA-62 (RF-62) O bloco da fase 1 contém "em uso" (EN: "in use"), "5 pessoas", "10 mil", "3 meses" e "1 semana", e cita Java, React e MySQL.
- CA-63 (RF-63) O bloco da fase 2 contém "em desenvolvimento" (EN: "in development"), "8 empresas", "XML", "QR"; nenhum dos números "5 pessoas", "10 mil", "3 meses", "1 semana" aparece dentro dele; o texto da página não contém "em produção" aplicado à fase 2.
- CA-64 (RF-64) Existe o espaço reservado com o texto exato do RF-64 e nenhum elemento de imagem de print. Versão: 2
- CA-65 (RF-65) A página não tem `href` para `github.com/MarcosMilezarek/patrimonial` nem botão de repositório, e contém a frase sobre repositório privado.
- CA-66 (RF-66) Mesmo critério de CA-60, aplicado a esta página.

### Caso Gestão de Gastos

- RF-67 A página do caso, em `/projetos/gestao-de-gastos/` (EN: `/en/projetos/gestao-de-gastos/`), tem o rótulo `[MOBILE FIRST] / [FINANÇAS]`, o nome, o problema, o que foi construído, o que foi difícil e as tecnologias. Versão: 1
- RF-68 O conteúdo declara: sistema mobile first para um casal; contas individuais e conjunta; divisão de despesas proporcional à renda; cartão de crédito com parcelas e fatura; recorrências, metas, planejamento e relatórios; tema claro e escuro; FastAPI, SQLAlchemy, React 19, TypeScript, TanStack Query, Recharts, MySQL, Docker; testes com pytest e Vitest. Versão: 2
- RF-69 A página mostra, no topo, espaço reservado rotulado em moldura de celular para o print da página inicial ("Print da página inicial da Gestão de Gastos: a enviar"), sem imagem inventada. Versão: 2
- RF-70 O único link externo do caso é o repositório `github.com/MarcosMilezarek/gestao-gastos-familiares`. Versão: 1
- RF-71 A página tem "Voltar aos projetos" e o cabeçalho do RF-01. Versão: 1

Critérios de aceite:

- CA-67 (RF-67) A página tem `h1`, o rótulo exato e seções com texto de problema, construção, desafio e tecnologias.
- CA-68 (RF-68) O texto contém cada afirmação do RF-68.
- CA-69 (RF-69) Existe o espaço reservado com o texto exato do RF-69 dentro de moldura de celular e nenhum elemento de imagem de print. Versão: 2
- CA-70 (RF-70) O `href` externo do caso é o do RF-70 e nenhum outro (fora cabeçalho e rodapé).
- CA-71 (RF-71) Mesmo critério de CA-60, aplicado a esta página.

### Idiomas

- RF-72 O site tem dois idiomas com as rotas: PT em `/` (padrão) e EN em `/en/`; casos em `/projetos/<slug>/` e `/en/projetos/<slug>/`, todas sob o `basePath` `/portfolio`. Os slugs são `teamup`, `inventario-patrimonial` e `gestao-de-gastos`. Versão: 1
- RF-73 O alternador PT/EN leva à página equivalente no outro idioma (mesma página, mesmo tipo: home para home, caso para o mesmo caso). Versão: 1
- RF-74 Cada página declara o idioma correto no atributo `lang` do documento (`pt-BR` ou `en`). Versão: 1
- RF-75 Paridade: toda página, bloco, link e imagem existe nos dois idiomas, com o mesmo conteúdo. O inglês é tradução do conteúdo real, sem conteúdo novo. Versão: 1
- RF-76 O texto alternativo das imagens, os rótulos de projeto, as respostas da sanfona e os espaços reservados também são traduzidos. Versão: 1

Critérios de aceite:

- CA-72 (RF-72) As oito URLs (`/portfolio/`, `/portfolio/en/` e os três casos em cada idioma) retornam HTTP 200 na saída exportada.
- CA-73 (RF-73) Clicar no alternador em `/portfolio/projetos/teamup/` leva a `/portfolio/en/projetos/teamup/`, e vice-versa; na home, leva à home do outro idioma.
- CA-74 (RF-74) `document.documentElement.lang` é `pt-BR` nas páginas PT e `en` nas páginas EN.
- CA-75 (RF-75) Para cada par de páginas PT e EN, o número de blocos, de `a[href]` internos equivalentes, de imagens e de itens de lista é igual; nenhum texto em PT aparece na página EN, exceto nomes próprios, tecnologias e o rótulo do currículo em PDF em português.
- CA-76 (RF-76) Todas as imagens da página EN têm `alt` em inglês e todos os espaços reservados têm rótulo em inglês.

### Publicação

- RF-77 O site é gerado como exportação estática: um HTML por rota, sem servidor de aplicação, incluindo prévia própria (título, descrição e imagem de compartilhamento) por página de projeto. Rotas inexistentes mostram uma página de erro 404 própria; não há fallback de rota para a home. Versão: 1
- RF-78 A publicação ocorre no GitHub Pages, por GitHub Actions, no endereço `marcosmilezarek.github.io/portfolio/`, sem domínio próprio. Versão: 1
- RF-79 Todos os links internos, imagens, fontes e arquivos funcionam sob o `basePath` `/portfolio`. Versão: 1
- RF-80 Toda alteração em `main` dispara a publicação; falha na geração do site impede a publicação. Versão: 1

Critérios de aceite:

- CA-77 (RF-77) A geração produz um arquivo HTML para cada uma das oito rotas; cada página de projeto tem `og:title`, `og:description` e `og:image` próprios e distintos entre si; abrir uma rota inexistente retorna a página 404 do site.
- CA-78 (RF-78) Após a execução do fluxo de publicação, `https://marcosmilezarek.github.io/portfolio/` responde 200 com o Hero.
- CA-79 (RF-79) Rastreamento de todos os `href` e `src` internos nas oito páginas: nenhum retorna 404 e nenhum aponta para `/` fora de `/portfolio/`.
- CA-80 (RF-80) Um push que quebra a geração termina o fluxo com falha e não altera o site publicado; um push válido atualiza o site.

## Requisitos não funcionais

- RNF-01 Acessibilidade: WCAG 2.2 AA como piso em todas as páginas. Inclui navegação completa por teclado com foco visível, contraste de texto de pelo menos 4,5:1 (3:1 para texto grande e componentes), textos alternativos em todos os prints e imagens informativas, `lang` correto e hierarquia de títulos sem saltos. Versão: 1
- RNF-02 Movimento reduzido: com `prefers-reduced-motion: reduce`, nenhuma animação de carregamento, expansão do print, fluxo animado das etapas ou troca de tom é executada; o conteúdo permanece completo. Versão: 2
- RNF-03 Responsividade: o layout funciona de 360 a 1440 px de largura, sem rolagem horizontal e sem texto cortado ou sobreposto (exceto o corte intencional de "Milezarek"). O foco de projeto é desktop em 1440 x 900. Versão: 1
- RNF-04 Desempenho: em medição de laboratório da home em publicação, com perfil móvel, pontuação de Desempenho de pelo menos 90 e Acessibilidade, Boas práticas e SEO de pelo menos 95 (ver suposições). Versão: 1
- RNF-05 Conteúdo fiel: todo número, data e afirmação do site vem do currículo, de resposta do autor ou dos repositórios do Marcos; ausência de dado é espaço reservado ou pendência, nunca invenção. Versão: 2
- RNF-06 Privacidade: o site não exibe número de telefone escrito (o número só existe no `href` do link do WhatsApp), não carrega rastreadores de terceiros e não define cookies. Versão: 2
- RNF-07 Originalidade: textos, identidade, logotipo e imagens são próprios, com fontes de licença livre; a única imagem de terceiros é o retrato de Ada Lovelace em domínio público, com crédito no texto alternativo e no arquivo de procedência. Versão: 2
- RNF-08 Erros: o console do navegador não registra erros nas oito páginas em uso normal. Versão: 1
- RNF-09 Escrita: nenhum texto do site usa travessão nem meia-risca (separadores são vírgula, dois-pontos, parênteses, ponto ou barra). Versão: 1
- RNF-10 Dependências: o fluxo animado e as ilustrações do Como eu trabalho (RF-25, RF-26, RF-81) não acrescentam biblioteca nova ao projeto. Versão: 2

Critérios de aceite:

- CA-81 (RNF-01) Auditoria automática de acessibilidade nas oito páginas, em 1440 e em 360 px, sem violações de nível A ou AA; percurso por teclado alcança todo controle interativo, com indicador de foco visível; verificação manual de contraste nos dois tons de fundo.
- CA-82 (RNF-02) Com redução de movimento emulada, nenhuma animação CSS ou de script está em execução em nenhuma das oito páginas durante rolagem e navegação.
- CA-83 (RNF-03) Nas larguras 360, 768 e 1440 px, `document.documentElement.scrollWidth` é igual a `clientWidth` nas oito páginas.
- CA-84 (RNF-04) Auditoria de laboratório na home publicada atinge as pontuações do RNF-04.
- CA-85 (RNF-05) Cada número e data do site consta na tabela de fontes abaixo; revisão do texto não encontra afirmação sem origem.
- CA-86 (RNF-06) Na saída exportada, o número do telefone do currículo aparece só dentro do `href` `https://wa.me/5554981613303` (nunca em texto visível, `alt`, `aria-label`, `title` nem metadados de prévia); as requisições de rede carregam apenas recursos do próprio site; nenhum cookie é definido. Versão: 2
- CA-87 (RNF-07) Cada imagem tem origem registrada (próprio, repositório do TeamUp ou domínio público); nenhuma fonte exige licença paga.
- CA-88 (RNF-08) Em carga e navegação por todas as páginas, o console não registra mensagens de nível erro.
- CA-89 (RNF-09) Busca pelos caracteres travessão (U+2014) e meia-risca (U+2013) em `out/**/*.html`, nos arquivos de texto próprios do site e em `src/` retorna vazio (bibliotecas de terceiros em `out/` ficam fora da busca). Versão: 2
- CA-91 (RNF-10) O manifesto de dependências do projeto, após o fluxo e as ilustrações, não tem nenhuma dependência a mais do que antes deles. Versão: 2

## Fontes dos fatos exibidos

| Fato | Fonte |
| --- | --- |
| Cerca de 10 mil itens auditados | Currículo, resumo e experiência na Creral (fase 1) |
| Auditoria de no mínimo 3 meses (papel) para cerca de 1 semana | Currículo, experiência na Creral (fase 1) |
| 5 pessoas usam o sistema de auditoria | Currículo, experiência na Creral (fase 1) |
| Técnico em Informática na Creral desde jun/2024; suporte N1/N2 a cerca de 100 estações de trabalho | Currículo, experiência (Creral) |
| Sistemas internos em Java, React e MySQL; sistema de auditoria patrimonial feito do zero na Creral | Currículo, resumo e experiência (Creral) |
| Automações em Python para processos administrativos e integração entre sistemas internos | Currículo, experiência (Creral) |
| ADS no IFRS Erechim, jan/2024 a dez/2026, concluída (valor do Sobre: "Analista e Desenvolvedor de Sistemas") | Currículo, formação; conclusão em 2026 por resposta do autor (o currículo ainda diz "previsto"); texto do valor por escolha do autor |
| Técnico em Informática no IFRS, 2021 a 2023 | Currículo, formação |
| Monitor no Instituto Mix, jun/2023 a jan/2024 | Currículo, experiência |
| 9 migrações Flyway, JWT, BCrypt, CI, JUnit 5, Mockito, MockMvc (TeamUp) | Currículo, projetos |
| Idiomas: português nativo, inglês intermediário | Currículo, competências |
| Triagem de currículos por modelo de linguagem (OpenRouter), nota de aderência como recomendação e decisão sempre humana (TeamUp) | Repositório público do TeamUp |
| Prints da página inicial do TeamUp (`inicio-rh-vagas-desktop.png`, `inicio-vagas-celular.png`) | Prints enviados pelo autor |
| Notificações em tempo real (TeamUp) | Repositório público do TeamUp |
| Implantação do TeamUp: Nginx e `git pull` | Repositório público do TeamUp (cliente de API, fluxo de CI e README) |
| Implantação própria em VPS com Linux; Docker no Gestão de Gastos | Currículo, projetos (Docker no Gestão de Gastos); resposta do autor (VPS com Linux) |
| Conclusão do curso de ADS em 2026 | Resposta do autor (o currículo ainda diz "previsto") |
| Fase 2 do Patrimonial (8 empresas, XML da NF-e, QR, etc.) | Resposta do autor |
| Stack e funcionalidades do Gestão de Gastos | Resposta do autor e currículo, projetos |
| Resposta sobre trabalho remoto e disposição para mudança | Resposta do autor |

## Suposições

- S-01 O tom escuro ou claro dos blocos segue a alternância deste documento (o bloco O que vem em cada sistema segue a alternância: escuro).
- S-02 O limite de 1,5 s para a expansão do print, os 400 ms para a troca de tom e as pontuações do RNF-04 são aceitas como metas de partida.
- S-04 O item "Sobre" do menu leva ao bloco Sobre (onde fica a foto do Marcos), aceita como está.
- S-05 Os cinco textos de pergunta e resposta seguem o currículo e respostas do autor (inclusive a de trabalho remoto).

(S-03, tela de carregamento só na primeira página da visita, virou o RF-44.)

## Rastreabilidade

| Requisitos atingidos | Motivo |
| --- | --- |
| RF-13, RF-14 (removido), CA-13, CA-14 (removido), RF-47, RNF-02, S-04, Fontes dos fatos exibidos, Escopo, Convenções | O bloco Sobre entra no lugar de Números, com novos tópicos e sem rolagem de dígitos |
| RF-19, RF-20, CA-19, CA-20 | O print dos projetos no bloco Projetos é a página inicial de cada projeto |
| CA-51, RF-56, CA-56, RF-64, CA-64, RF-69, CA-69 | O topo de cada caso mostra a página inicial do projeto |
| RF-27, RF-68, Fontes dos fatos exibidos | A ferramenta de migração Python não aparece em "O que vem em cada sistema" |
| RF-29, CA-29, G-01 | A Trajetória se divide em dois grupos, experiência e formação |
| RF-03, CA-03, RF-34, CA-34, RF-39, CA-39, RF-40, CA-40, RF-42, CA-42, RNF-06, CA-86, Fora de escopo, Convenções | O contato por WhatsApp mostra só o rótulo; o número existe apenas no `href` |
| RF-25, CA-25, RF-26, CA-26, RF-81, CA-90, RF-58, CA-58, RNF-02, RNF-10, CA-91 | O fluxo animado e as ilustrações em estilo UML são componentes desenhados, sem biblioteca nova |
| RF-12 (removido), CA-12 (removido) | O Hero não tem o cartão de projeto em desenvolvimento |
| RF-10, CA-10, RNF-07, P-07 | O retrato não tem legenda de crédito visível; o crédito fica no `alt` e no arquivo de procedência |
| Nenhum requisito alterado (ver PENDÊNCIAS P-09) | A tipografia foi escolhida pelo usuário (Geist e Geist Mono), sem protótipo |

## PENDÊNCIAS

Perguntas em aberto:

- P-07 Autor e arquivo exato do retrato de Ada na fonte de domínio público (Wikimedia Commons), para o crédito no texto alternativo e no arquivo de procedência do RF-10: registrar na tarefa do Hero.
- P-09 Tipografia (Geist nos títulos e no corpo; rótulos em Geist Mono, ambas de licença livre, escolhidas pelo usuário sem protótipo): este documento não tem requisito de tipografia, então nada foi criado. A arquitetura registra a escolha; se o usuário quiser, vira RNF.
- P-14 Texto do Sobre usa "cerca de 100 estações de trabalho" (currículo, Creral) em vez de número animado; confirmar os textos PT e EN propostos no RF-13.
- P-15 Qual tipo de diagrama UML ilustra cada etapa do Como eu trabalho (RF-81) fica para o protótipo e a arquitetura; o requisito só exige o estilo de diagrama.

A arquitetura (`docs/arquitetura/`) e o protótipo precisam acompanhar: seções do Sobre (antes Números, sem a rolagem de dígitos nem o cálculo de "N+ anos"), Projetos (print da página inicial, TeamUp com notebook e celular sobreposto, rótulos dos espaços reservados), Como eu trabalho (fluxo animado e ilustrações como componentes, sem biblioteca nova, sem imagem do diagrama), caso TeamUp (seção Arquitetura como componente, sem `img`), Trajetória (dois grupos com título), Hero (sem cartão e sem legenda de crédito, crédito no `alt` e no arquivo de procedência), Contato, menu e rodapé (WhatsApp), O que vem em cada sistema e Gestão de Gastos (sem a ferramenta de migração Python na lista), e o que a arquitetura registrar sobre o telefone no site e no PDF. Código já implementado (se existir) acompanha os mesmos pontos.
- P-08 O PDF do currículo é a versão pública sem telefone: o Marcos precisa gerar e enviar; o nome do arquivo e o local ficam para a arquitetura.

Sugestões, não incluídas como requisito:

- G-01 Resolvida: a Trajetória separa experiência profissional e formação, e dentro de cada grupo a ordem atual já vai do mais recente ao mais antigo.
- G-02 Escolher o idioma pela preferência do navegador na primeira visita: não pedido, não incluído.
- G-03 Link do repositório do Patrimonial, se algum dia o repositório for aberto (hoje fora de escopo).
- G-04 Se os espaços reservados do Patrimonial e do Gastos ainda existirem na hora da publicação, avaliar adiar o anúncio dos casos até haver prints.
- G-05 Conferência de "Sem escassez fabricada" e de "textos concretos" na revisão de conteúdo, por serem critérios editoriais.
