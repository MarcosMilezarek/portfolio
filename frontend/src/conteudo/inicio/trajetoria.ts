import type { Traduzido } from "@/lib/idioma";

export type Entrada = {
  periodo: Traduzido<string>;
  cargo: Traduzido<string>;
  instituicao: Traduzido<string>;
  ativa?: boolean;
};

export type Grupo = {
  titulo: Traduzido<string>;
  entradas: Entrada[];
};

export const secao = {
  titulo: {
    pt: "Trajetória",
    en: "Career",
  },
};

export const trajetoria = {
  grupos: [
    {
      titulo: {
        pt: "Experiência profissional",
        en: "Professional experience",
      },
      entradas: [
        {
          periodo: {
            pt: "jun/2024 a atual",
            en: "Jun 2024 to present",
          },
          cargo: {
            pt: "Técnico em Informática",
            en: "IT Technician",
          },
          instituicao: {
            pt: "Creral",
            en: "Creral",
          },
          ativa: true,
        },
        {
          periodo: {
            pt: "jun/2023 a jan/2024",
            en: "Jun 2023 to Jan 2024",
          },
          cargo: {
            pt: "Monitor de Informática",
            en: "IT Monitor",
          },
          instituicao: {
            pt: "Instituto Mix",
            en: "Instituto Mix",
          },
          ativa: false,
        },
      ],
    },
    {
      titulo: {
        pt: "Formação",
        en: "Education",
      },
      entradas: [
        {
          periodo: {
            pt: "jan/2024 a dez/2026 (concluída)",
            en: "Jan 2024 to Dec 2026 (completed)",
          },
          cargo: {
            pt: "Análise e Desenvolvimento de Sistemas",
            en: "Systems Analysis and Development",
          },
          instituicao: {
            pt: "IFRS Erechim",
            en: "IFRS Erechim",
          },
          ativa: false,
        },
        {
          periodo: {
            pt: "2021 a 2023",
            en: "2021 to 2023",
          },
          cargo: {
            pt: "Técnico em Informática",
            en: "IT Technician",
          },
          instituicao: {
            pt: "IFRS",
            en: "IFRS",
          },
          ativa: false,
        },
      ],
    },
  ] as const,
} as const;
