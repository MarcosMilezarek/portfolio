import {
  ItemVisual,
  Traduzido,
} from "@/lib/idioma";

export interface Destaque {
  slug: string;
  rotulo: Traduzido<string>;
  nome: Traduzido<string>;
  resumo: Traduzido<string>;
  textoVerCaso: Traduzido<string>;
  moldura: "notebook" | "celular";
  print: ItemVisual;
  telaSobreposta?: ItemVisual;
}

export interface Secundario {
  nome: string;
  frase: Traduzido<string>;
  url: string;
}

export const secao = {
  titulo: {
    pt: "Projetos",
    en: "Projects",
  },
} as const;

const destaques: Destaque[] = [
  {
    slug: "teamup",
    rotulo: {
      pt: "[SISTEMA WEB] / [RH]",
      en: "[WEB SYSTEM] / [HR]",
    },
    nome: {
      pt: "TeamUp",
      en: "TeamUp",
    },
    resumo: {
      pt: "Plataforma de recrutamento e seleção com IA assistida",
      en: "Recruitment and selection platform with AI-assisted screening",
    },
    textoVerCaso: {
      pt: "Ver caso",
      en: "View case",
    },
    moldura: "notebook",
    print: {
      arquivo: "/imagens/capas/teamup.webp",
      largura: 1536,
      altura: 1024,
      alt: {
        pt: "Mockup do TeamUp em notebook e celular: painel de vagas do RH e lista de vagas abertas para candidatos",
        en: "TeamUp mockup on laptop and phone: HR openings dashboard and list of open positions for candidates",
      },
    },
  },
  {
    slug: "inventario-patrimonial",
    rotulo: {
      pt: "[SISTEMA INTERNO] / [PATRIMÔNIO]",
      en: "[INTERNAL SYSTEM] / [ASSETS]",
    },
    nome: {
      pt: "Inventário Patrimonial",
      en: "Asset Inventory",
    },
    resumo: {
      pt: "Sistema de controle patrimonial para empresas",
      en: "Asset management system for companies",
    },
    textoVerCaso: {
      pt: "Ver caso",
      en: "View case",
    },
    moldura: "notebook",
    print: {
      arquivo: "/imagens/capas/inventario-patrimonial.webp",
      largura: 1448,
      altura: 1086,
      alt: {
        pt: "Mockup do Inventário Patrimonial em notebook sobre uma mesa, com a tela verde anunciando que o sistema está chegando",
        en: "Asset Inventory mockup on a laptop on a desk, with a green screen announcing the system is coming",
      },
    },
  },
  {
    slug: "gestao-de-gastos",
    rotulo: {
      pt: "[MOBILE FIRST] / [FINANÇAS]",
      en: "[MOBILE FIRST] / [FINANCE]",
    },
    nome: {
      pt: "Gestão de Gastos",
      en: "Family Expense Management",
    },
    resumo: {
      pt: "Aplicativo para controle de gastos familiares",
      en: "Mobile app for family expense tracking",
    },
    textoVerCaso: {
      pt: "Ver caso",
      en: "View case",
    },
    moldura: "notebook",
    print: {
      arquivo: "/imagens/capas/gestao-de-gastos.webp",
      largura: 1448,
      altura: 1086,
      alt: {
        pt: "Mockup da Gestão de Gastos em notebook e celular: tela inicial com saldo da conta conjunta e aporte do mês de cada pessoa",
        en: "Family Expense Management mockup on laptop and phone: home screen with joint account balance and each person's monthly contribution",
      },
    },
  },
];

const secundarios: Secundario[] = [
  {
    nome: "Otimização Windows",
    frase: {
      pt: "Ferramenta PowerShell para limpeza, manutenção e otimização de estações Windows",
      en: "PowerShell tool for cleaning, maintenance and optimization of Windows workstations",
    },
    url: "https://github.com/MarcosMilezarek/otimizacao-windows",
  },
  {
    nome: "API de tarefas",
    frase: {
      pt: "API REST em Java com JWT, Flyway e testes",
      en: "REST API in Java with JWT, Flyway and tests",
    },
    url: "https://github.com/MarcosMilezarek/to-do-list",
  },
];

export { destaques, secundarios };
