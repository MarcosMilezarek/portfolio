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
      arquivo: "/imagens/teamup/inicio-rh-vagas-desktop.png",
      largura: 1920,
      altura: 1290,
      alt: {
        pt: "Print da página inicial do TeamUp: painel de vagas do RH com lista de posições abertas",
        en: "TeamUp home page print: HR openings dashboard with list of open positions",
      },
    },
    telaSobreposta: {
      arquivo: "/imagens/teamup/inicio-vagas-celular.png",
      largura: 1170,
      altura: 2532,
      alt: {
        pt: "Print de uma vaga aberta no TeamUp em dispositivo móvel",
        en: "TeamUp job opening print on mobile device",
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
      reservado: true,
      rotulo: {
        pt: "Print da página inicial do Inventário Patrimonial: a enviar",
        en: "Asset Inventory home page print: to be sent",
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
    moldura: "celular",
    print: {
      reservado: true,
      rotulo: {
        pt: "Print da página inicial da Gestão de Gastos: a enviar",
        en: "Family Expense Management home page print: to be sent",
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
