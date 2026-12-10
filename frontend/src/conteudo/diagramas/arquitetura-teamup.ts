import type { Traduzido } from "@/lib/idioma";

export const diagramaArquiteturaTeamUp = {
  titulo: {
    pt: "Arquitetura do TeamUp",
    en: "TeamUp architecture",
  } as Traduzido<string>,

  legenda: {
    pt: "Arquitetura do TeamUp",
    en: "TeamUp architecture",
  } as Traduzido<string>,

  descricao: {
    pt: "Diagrama de arquitetura do TeamUp: o Portal do Candidato e o Painel do RH, feitos em React, se comunicam por HTTPS com a API de back-end, em Java 21 e Spring Boot, que usa o banco de dados MySQL, o armazenamento de arquivos, o serviço de IA via OpenRouter e o serviço de notificação em tempo real.",
    en: "TeamUp architecture diagram: the Candidate portal and the HR dashboard, built in React, talk over HTTPS to the back-end API, in Java 21 and Spring Boot, which uses the MySQL database, file storage, the AI service through OpenRouter and the real-time notification service.",
  } as Traduzido<string>,

  rotulos: {
    tituloGeral: {
      pt: "ARQUITETURA WEB BASEADA EM APIS",
      en: "API-BASED WEB ARCHITECTURE",
    } as Traduzido<string>,

    portalCandidato: {
      pt: "Portal do Candidato",
      en: "Candidate portal",
    } as Traduzido<string>,

    painelRH: {
      pt: "Painel do RH",
      en: "HR dashboard",
    } as Traduzido<string>,

    apiBancoDados: {
      pt: "API / Back-end",
      en: "API / Back end",
    } as Traduzido<string>,

    bancodeDados: {
      pt: "Banco de dados",
      en: "Database",
    } as Traduzido<string>,

    armazenamentoArquivos: {
      pt: "Armazenamento de arquivos",
      en: "File storage",
    } as Traduzido<string>,

    servicoIA: {
      pt: "Serviço de IA",
      en: "AI service",
    } as Traduzido<string>,

    servicoNotificacao: {
      pt: "Serviço de notificação",
      en: "Notification service",
    } as Traduzido<string>,

    tecReact: "React",
    tecMySQL: "MySQL",
    tecSpringBoot: "Java 21 · Spring Boot",
    tecOpenRouter: "OpenRouter",

    tempoReal: {
      pt: "Tempo real",
      en: "Real time",
    } as Traduzido<string>,

    https: "HTTPS",
  },
};
