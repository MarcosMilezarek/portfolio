import type { Traduzido } from "@/lib/idioma";
import type { ImagemArquivo } from "@/lib/idioma";

export type Topico = {
  valor: Traduzido<string>;
  detalhes: Traduzido<string>;
};

export const sobre = {
  titulo: {
    pt: "Sobre",
    en: "About",
  } as Traduzido<string>,
  topicos: [
    {
      valor: {
        pt: "Técnico em Informática",
        en: "IT Technician",
      },
      detalhes: {
        pt: "Creral, desde jun/2024: suporte N1/N2 a cerca de 100 estações de trabalho",
        en: "Creral, since Jun 2024: L1/L2 support for about 100 workstations",
      },
    },
    {
      valor: {
        pt: "Sistemas internos em Java, React e MySQL",
        en: "Internal systems in Java, React and MySQL",
      },
      detalhes: {
        pt: "Sistema de auditoria patrimonial feito do zero na Creral",
        en: "Asset audit system built from scratch at Creral",
      },
    },
    {
      valor: {
        pt: "Automações em Python",
        en: "Python automation",
      },
      detalhes: {
        pt: "Processos administrativos e integração entre sistemas internos",
        en: "Administrative processes and integration between internal systems",
      },
    },
    {
      valor: {
        pt: "Analista e Desenvolvedor de Sistemas",
        en: "Systems Analyst and Developer",
      },
      detalhes: {
        pt: "IFRS Erechim, concluído em 2026",
        en: "IFRS Erechim, completed in 2026",
      },
    },
  ] as const,
  foto: {
    arquivo: "/imagens/marcos.webp",
    largura: 900,
    altura: 1125,
    alt: {
      pt: "Retrato de Marcos Milezarek de terno azul-marinho sobre fundo escuro",
      en: "Portrait of Marcos Milezarek in a navy suit against a dark background",
    },
  } as const satisfies ImagemArquivo,
};
