import type { Traduzido } from "@/lib/idioma";

export const rodape = {
  rotulos: {
    navegacao: {
      pt: "Navegação",
      en: "Navigation",
    } as Traduzido<string>,
    contato: {
      pt: "Contato",
      en: "Contact",
    } as Traduzido<string>,
    idioma: {
      pt: "Idioma",
      en: "Language",
    } as Traduzido<string>,
  },

  credito: {
    pt: "© 2026 Marcos Milezarek · Erechim/RS",
    en: "© 2026 Marcos Milezarek · Erechim, Brazil",
  } as Traduzido<string>,

  assinatura: "Milezarek",

  stacks: [
    "Java",
    "Spring Boot",
    "Spring Security",
    "JPA/Hibernate",
    "JWT",
    "Flyway",
    "Swagger",
    "React",
    "Python",
    "MySQL",
    "JUnit 5",
    "Mockito",
    "Docker",
    "Linux",
    "Git",
  ] as const,

  rotuloStacks: {
    pt: "Tecnologias com que trabalho",
    en: "Technologies I work with",
  } as Traduzido<string>,
};
