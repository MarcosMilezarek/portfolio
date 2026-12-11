import type { Caso } from "./tipos";

export const teamup: Caso = {
  slug: "teamup",
  nome: { pt: "TeamUp", en: "TeamUp" },
  rotulo: { pt: "[SISTEMA WEB] / [RH]", en: "[WEB SYSTEM] / [HR]" },
  resumo: {
    pt: "Plataforma web de recrutamento e seleção que usa IA para ordenar a leitura de currículos. A decisão é sempre de uma pessoa.",
    en: "Web recruitment and selection platform that uses AI to order the reading of résumés. The decision always belongs to a person.",
  },
  moldura: "notebook",
  topo: {
    arquivo: "/imagens/teamup/inicio-rh-vagas-desktop.png",
    largura: 1920,
    altura: 1290,
    alt: {
      pt: "Página inicial do TeamUp no painel do RH: lista de vagas com local, data de publicação e status, abas de filtro, campo de busca e botão Nova vaga.",
      en: "TeamUp home page in the HR dashboard: list of openings with location, publication date and status, filter tabs, search field and a New opening button.",
    },
  },
  problema: {
    titulo: { pt: "O problema", en: "The problem" },
    paragrafos: {
      pt: [
        "Em um RH pequeno, ler todos os currículos de cada vaga consome o tempo que sobraria para conversar com os candidatos. O TeamUp reúne vagas, candidaturas e currículos em um só lugar e entrega ao recrutador uma nota de aderência para priorizar a leitura.",
        "É o meu trabalho de conclusão do curso de Análise e Desenvolvimento de Sistemas no IFRS Erechim, modelado com requisitos de uma empresa real.",
      ],
      en: [
        "In a small HR team, reading every résumé for each opening takes the time that would be left to talk to candidates. TeamUp gathers openings, applications and résumés in one place and gives the recruiter a fit score to prioritize reading.",
        "It is my final project for the Systems Analysis and Development course at IFRS Erechim, modeled with requirements from a real company.",
      ],
    },
  },
  construido: {
    titulo: { pt: "O que foi construído", en: "What was built" },
    paragrafos: {
      pt: [
        "O RH publica vagas, os candidatos enviam o currículo e a triagem por IA, via OpenRouter, devolve uma nota de aderência para cada candidatura. Tudo roda sobre uma API REST em Java 21 e Spring Boot, com interface em React.",
      ],
      en: [
        "HR publishes openings, candidates submit their résumé and the AI screening, through OpenRouter, returns a fit score for each application. Everything runs on a REST API in Java 21 and Spring Boot, with a React interface.",
      ],
    },
    itens: [
      {
        rotulo: { pt: "Triagem por IA", en: "AI screening" },
        texto: {
          pt: "A nota de aderência é uma recomendação para ordenar a leitura, nunca uma decisão.",
          en: "The fit score is a recommendation to order the reading, never a decision.",
        },
      },
      {
        rotulo: { pt: "Notificações", en: "Notifications" },
        texto: { pt: "Avisos em tempo real.", en: "Real-time alerts." },
      },
      {
        rotulo: { pt: "API REST", en: "REST API" },
        texto: {
          pt: "Autenticação com JWT e senhas protegidas com BCrypt.",
          en: "Authentication with JWT and passwords protected with BCrypt.",
        },
      },
    ],
  },
  dificil: {
    titulo: { pt: "Por que é difícil", en: "Why it is hard" },
    paragrafos: {
      pt: [
        "O risco de triar currículos com IA é a nota virar a decisão. No TeamUp ela é só uma recomendação, e quem aprova ou recusa é sempre uma pessoa.",
        "O sistema parte de requisitos de uma empresa real, modelados em UML.",
      ],
      en: [
        "The risk of screening résumés with AI is the score becoming the decision. In TeamUp it is only a recommendation, and whoever approves or rejects is always a person.",
        "The system starts from requirements of a real company, modeled in UML.",
      ],
    },
  },
  decisoes: {
    titulo: { pt: "Decisões técnicas", en: "Technical decisions" },
    paragrafos: { pt: [], en: [] },
    itens: [
      {
        rotulo: { pt: "Decisão humana", en: "Human decision" },
        texto: {
          pt: "A nota recomenda; a pessoa decide.",
          en: "The score recommends; the person decides.",
        },
      },
      {
        rotulo: { pt: "Banco versionado", en: "Versioned database" },
        texto: {
          pt: "9 migrações Flyway registram cada mudança do esquema.",
          en: "9 Flyway migrations record every schema change.",
        },
      },
      {
        rotulo: { pt: "Testes", en: "Tests" },
        texto: {
          pt: "Unidade e integração com JUnit 5, Mockito e MockMvc.",
          en: "Unit and integration with JUnit 5, Mockito and MockMvc.",
        },
      },
      {
        rotulo: { pt: "CI", en: "CI" },
        texto: {
          pt: "GitHub Actions roda build e testes a cada alteração enviada.",
          en: "GitHub Actions runs build and tests on every pushed change.",
        },
      },
    ],
  },
  galeria: [
    {
      visual: {
        arquivo: "/imagens/teamup/login-desktop.png",
        largura: 1440,
        altura: 900,
        alt: {
          pt: "Tela de login do TeamUp: título Entrar, campos de e-mail e senha, botão Entrar e link para criar cadastro de candidato.",
          en: "TeamUp login screen: Sign in title, email and password fields, a sign-in button and a link to create a candidate account.",
        },
      },
      legenda: { pt: "Login", en: "Login" },
      moldura: "notebook",
    },
    {
      visual: {
        arquivo: "/imagens/teamup/rh-vagas-desktop.png",
        largura: 1440,
        altura: 900,
        alt: {
          pt: "Painel do RH no TeamUp: tabela de vagas com local, data de publicação e status, abas Abertas, Rascunhos, Encerradas e Todas, busca e botão Nova vaga.",
          en: "HR dashboard in TeamUp: table of openings with location, publication date and status, tabs for Open, Drafts, Closed and All, search and a New opening button.",
        },
      },
      legenda: { pt: "Vagas do RH", en: "HR openings" },
      moldura: "notebook",
    },
    {
      visual: {
        arquivo: "/imagens/teamup/candidato-curriculo-desktop.png",
        largura: 1440,
        altura: 1104,
        alt: {
          pt: "Tela Meu currículo do candidato no TeamUp: formulário com contato, resumo profissional, formação, experiência e competências.",
          en: "My résumé screen for the candidate in TeamUp: form with contact, professional summary, education, experience and skills.",
        },
      },
      legenda: { pt: "Currículo do candidato", en: "Candidate résumé" },
      moldura: "notebook",
    },
    {
      visual: {
        arquivo: "/imagens/teamup/candidato-vaga-mobile.png",
        largura: 780,
        altura: 1688,
        alt: {
          pt: "Detalhe de uma vaga no celular: descrição, requisitos e o resumo da candidatura com o botão Confirmar candidatura.",
          en: "Opening details on a phone: description, requirements and the application summary with the Confirm application button.",
        },
      },
      legenda: { pt: "Vaga no celular", en: "Opening on mobile" },
      moldura: "celular",
    },
  ],
  diagrama: "arquitetura-teamup",
  stack: [
    {
      grupo: { pt: "Back-end", en: "Back end" },
      itens: "Java 21, Spring Boot, Spring Security, JPA",
    },
    { grupo: { pt: "Dados", en: "Data" }, itens: "MySQL, Flyway" },
    { grupo: { pt: "Front-end", en: "Front end" }, itens: "React" },
    { grupo: { pt: "IA", en: "AI" }, itens: "OpenRouter" },
    { grupo: { pt: "Segurança", en: "Security" }, itens: "JWT, BCrypt" },
    {
      grupo: { pt: "Qualidade", en: "Quality" },
      itens: "JUnit 5, Mockito, MockMvc, GitHub Actions",
    },
  ],
  repositorio: {
    url: "https://github.com/MarcosMilezarek/ProjetoIntegrador-ADS2026",
  },
  metadados: {
    titulo: { pt: "TeamUp", en: "TeamUp" },
    descricao: {
      pt: "Plataforma web de recrutamento e seleção com triagem de currículos por IA e decisão sempre humana. Java 21, Spring Boot e React.",
      en: "Web recruitment and selection platform with AI résumé screening and an always human decision. Java 21, Spring Boot and React.",
    },
    imagemOg: "/imagens/og/teamup.png",
  },
};
