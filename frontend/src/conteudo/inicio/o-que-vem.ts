import type { Traduzido } from "@/lib/idioma";

export type Item = {
  rotulo: Traduzido<string>;
  frase: Traduzido<string>;
  destaques: Traduzido<readonly string[]>;
};

export const secao = {
  titulo: {
    pt: "O que vem em cada sistema",
    en: "What every system ships with",
  },
};

export const oQueVem = {
  itens: [
    {
      rotulo: {
        pt: "Testes",
        en: "Tests",
      },
      frase: {
        pt: "Unidade e integração com JUnit 5, Mockito e MockMvc; pytest e Vitest onde o projeto pede",
        en: "Unit and integration tests with JUnit 5, Mockito and MockMvc; pytest and Vitest where the project calls for them",
      },
      destaques: {
        pt: ["JUnit 5", "pytest"],
        en: ["JUnit 5", "pytest"],
      },
    },
    {
      rotulo: {
        pt: "CI",
        en: "CI",
      },
      frase: {
        pt: "GitHub Actions roda build e testes a cada alteração enviada",
        en: "GitHub Actions runs build and tests on every pushed change",
      },
      destaques: {
        pt: ["GitHub Actions"],
        en: ["GitHub Actions"],
      },
    },
    {
      rotulo: {
        pt: "Migrações versionadas",
        en: "Versioned migrations",
      },
      frase: {
        pt: "Mudanças de banco versionadas com Flyway",
        en: "Database changes versioned with Flyway",
      },
      destaques: {
        pt: ["Flyway"],
        en: ["Flyway"],
      },
    },
    {
      rotulo: {
        pt: "Segurança",
        en: "Security",
      },
      frase: {
        pt: "Autenticação com Spring Security e JWT; senhas protegidas com BCrypt",
        en: "Authentication with Spring Security and JWT; passwords protected with BCrypt",
      },
      destaques: {
        pt: ["Spring Security", "JWT"],
        en: ["Spring Security", "JWT"],
      },
    },
    {
      rotulo: {
        pt: "Deploy próprio",
        en: "Own deployment",
      },
      frase: {
        pt: "VPS própria com Linux; Docker onde o projeto usa",
        en: "own VPS with Linux; Docker where the project uses it",
      },
      destaques: {
        pt: ["VPS própria"],
        en: ["own VPS"],
      },
    },
    {
      rotulo: {
        pt: "Documentação",
        en: "Documentation",
      },
      frase: {
        pt: "Requisitos e arquitetura documentados, com diagramas UML",
        en: "Requirements and architecture documented, with UML diagrams",
      },
      destaques: {
        pt: ["diagramas UML"],
        en: ["UML diagrams"],
      },
    },
  ] as const,
};
