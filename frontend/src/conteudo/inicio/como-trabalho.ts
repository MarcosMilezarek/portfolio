import type { Traduzido } from "@/lib/idioma";

export type Etapa = {
  numero: string;
  titulo: Traduzido<string>;
};

export const comoTrabalho = {
  titulo: {
    pt: "Como eu trabalho",
    en: "How I work",
  } as const satisfies Traduzido<string>,
  etapas: [
    {
      numero: "01",
      titulo: {
        pt: "Levantamento de requisitos",
        en: "Requirements gathering",
      },
    },
    {
      numero: "02",
      titulo: {
        pt: "Modelagem (UML e arquitetura)",
        en: "Modeling (UML and architecture)",
      },
    },
    {
      numero: "03",
      titulo: {
        pt: "Construção com testes e CI",
        en: "Build with tests and CI",
      },
    },
    {
      numero: "04",
      titulo: {
        pt: "Deploy e entrega",
        en: "Deploy and delivery",
      },
    },
  ] as const satisfies readonly Etapa[],
};
