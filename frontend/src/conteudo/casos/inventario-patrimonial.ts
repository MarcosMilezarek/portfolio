import type { Caso } from "./tipos";

export const inventarioPatrimonial: Caso = {
  slug: "inventario-patrimonial",
  nome: { pt: "Inventário Patrimonial", en: "Asset Inventory" },
  rotulo: {
    pt: "[SISTEMA INTERNO] / [PATRIMÔNIO]",
    en: "[INTERNAL SYSTEM] / [ASSETS]",
  },
  resumo: {
    pt: "Sistema interno da Creral para controlar o patrimônio, contado em duas fases: a primeira já em uso, a segunda em desenvolvimento.",
    en: "Internal system at Creral to control assets, told in two phases: the first already in use, the second in development.",
  },
  moldura: "notebook",
  topo: {
    arquivo: "/imagens/capas/inventario-patrimonial.webp",
    largura: 1448,
    altura: 1086,
    alt: {
      pt: "Mockup do Inventário Patrimonial em notebook sobre uma mesa, com a tela verde anunciando que o sistema está chegando",
      en: "Asset Inventory mockup on a laptop on a desk, with a green screen announcing the system is coming",
    },
  },
  problema: {
    titulo: { pt: "O problema", en: "The problem" },
    paragrafos: {
      pt: [
        "A auditoria do patrimônio era feita em papel e levava meses, sem uma visão única da situação de cada item.",
        "Por isso o caso tem duas fases: um sistema de auditoria já em uso e um inventário completo em desenvolvimento.",
      ],
      en: [
        "The asset audit was done on paper and took months, with no single view of the status of each item.",
        "That is why the case has two phases: an audit system already in use and a complete inventory in development.",
      ],
    },
  },
  construido: {
    titulo: { pt: "O que foi construído", en: "What was built" },
    paragrafos: { pt: [], en: [] },
    subsecoes: [
      {
        rotulo: { pt: "[FASE 1] / [EM USO]", en: "[PHASE 1] / [IN USE]" },
        paragrafos: {
          pt: [
            "Sistema de auditoria patrimonial feito do zero na Creral, com Java, React e MySQL, já em uso. Integra a base de bens do ERP e normaliza dados incompatíveis no status de cada item.",
            "Usado por 5 pessoas para auditar cerca de 10 mil itens. A auditoria passou de no mínimo 3 meses, em papel, para cerca de 1 semana.",
          ],
          en: [
            "Asset audit system built from scratch at Creral, with Java, React and MySQL, already in use. It integrates the ERP asset base and normalizes incompatible data into the status of each item.",
            "Used by 5 people to audit about 10 thousand items. The audit went from at least 3 months, on paper, to about 1 week.",
          ],
        },
      },
      {
        rotulo: {
          pt: "[FASE 2] / [EM DESENVOLVIMENTO]",
          en: "[PHASE 2] / [IN DEVELOPMENT]",
        },
        paragrafos: {
          pt: [
            "Inventário Patrimonial completo para as 8 empresas do grupo, em desenvolvimento: entrada de bens pelo XML da NF-e, etiqueta QR, transferências, cessão entre empresas, manutenção e relatórios.",
          ],
          en: [
            "Complete Asset Inventory for the group's 8 companies, in development: asset entry from the NF-e XML, QR label, transfers, assignment between companies, maintenance and reports.",
          ],
        },
      },
    ],
  },
  dificil: {
    titulo: { pt: "Por que é difícil", en: "Why it is hard" },
    paragrafos: {
      pt: [
        "A base de bens do ERP traz dados incompatíveis entre si. A fase 1 os normaliza no status de cada item, para que a auditoria compare itens de origens diferentes.",
        "Na fase 2, cada bem precisa ser rastreado desde a entrada pelo XML da NF-e, com etiqueta QR e histórico de transferências.",
      ],
      en: [
        "The ERP asset base holds data that do not match each other. Phase 1 normalizes them into the status of each item, so the audit can compare items from different origins.",
        "In phase 2, each asset must be tracked from the entry through the NF-e XML, with a QR label and a transfer history.",
      ],
    },
  },
  decisoes: {
    titulo: { pt: "Decisões técnicas", en: "Technical decisions" },
    paragrafos: { pt: [], en: [] },
    itens: [
      {
        rotulo: { pt: "Entrada por XML", en: "XML entry" },
        texto: {
          pt: "Os bens entram pelo XML da NF-e.",
          en: "Assets enter through the NF-e XML.",
        },
      },
      {
        rotulo: { pt: "Etiqueta QR", en: "QR label" },
        texto: {
          pt: "Cada bem recebe uma etiqueta QR.",
          en: "Each asset gets a QR label.",
        },
      },
      {
        rotulo: { pt: "Transferências", en: "Transfers" },
        texto: {
          pt: "Transferências e cessão entre as empresas do grupo.",
          en: "Transfers and assignment between the group's companies.",
        },
      },
    ],
  },
  galeria: [
    {
      visual: {
        reservado: true,
        rotulo: {
          pt: "Print do Inventário Patrimonial: a enviar",
          en: "Asset Inventory print: to be sent",
        },
      },
      legenda: {
        pt: "Print do Inventário Patrimonial",
        en: "Asset Inventory print",
      },
      moldura: "notebook",
    },
    {
      visual: {
        reservado: true,
        rotulo: {
          pt: "Print do Inventário Patrimonial: a enviar",
          en: "Asset Inventory print: to be sent",
        },
      },
      legenda: {
        pt: "Print do Inventário Patrimonial",
        en: "Asset Inventory print",
      },
      moldura: "notebook",
    },
    {
      visual: {
        reservado: true,
        rotulo: {
          pt: "Print do Inventário Patrimonial: a enviar",
          en: "Asset Inventory print: to be sent",
        },
      },
      legenda: {
        pt: "Print do Inventário Patrimonial",
        en: "Asset Inventory print",
      },
      moldura: "notebook",
    },
  ],
  stack: [
    { grupo: { pt: "Back-end", en: "Back end" }, itens: "Java" },
    { grupo: { pt: "Front-end", en: "Front end" }, itens: "React" },
    { grupo: { pt: "Dados", en: "Data" }, itens: "MySQL" },
  ],
  notaRepositorio: {
    pt: "O repositório é privado, por se tratar de sistema interno de empregador.",
    en: "The repository is private because it is an internal system owned by an employer.",
  },
  metadados: {
    titulo: { pt: "Inventário Patrimonial", en: "Asset Inventory" },
    descricao: {
      pt: "Sistema de auditoria patrimonial feito do zero na Creral (Java, React e MySQL) e inventário completo em desenvolvimento.",
      en: "Asset audit system built from scratch at Creral (Java, React and MySQL) and a complete inventory in development.",
    },
    imagemOg: "/imagens/og/inventario-patrimonial.png",
  },
};
