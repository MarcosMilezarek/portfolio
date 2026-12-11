import type { Caso } from "./tipos";

const printReservado = {
  visual: {
    reservado: true,
    rotulo: {
      pt: "Print da Gestão de Gastos: a enviar",
      en: "Family Expense Management print: to be sent",
    },
  },
  legenda: {
    pt: "Print da Gestão de Gastos",
    en: "Family Expense Management print",
  },
  moldura: "celular",
} as const;

export const gestaoDeGastos: Caso = {
  slug: "gestao-de-gastos",
  nome: { pt: "Gestão de Gastos", en: "Family Expense Management" },
  rotulo: {
    pt: "[MOBILE FIRST] / [FINANÇAS]",
    en: "[MOBILE FIRST] / [FINANCE]",
  },
  resumo: {
    pt: "Sistema mobile first para um casal controlar contas individuais e conjunta, com a divisão das despesas proporcional à renda.",
    en: "Mobile-first system for a couple to manage individual and joint accounts, with expenses split in proportion to income.",
  },
  moldura: "notebook",
  topo: {
    arquivo: "/imagens/capas/gestao-de-gastos.webp",
    largura: 1448,
    altura: 1086,
    alt: {
      pt: "Mockup da Gestão de Gastos em notebook e celular: tela inicial com saldo da conta conjunta e aporte do mês de cada pessoa",
      en: "Family Expense Management mockup on laptop and phone: home screen with joint account balance and each person's monthly contribution",
    },
  },
  problema: {
    titulo: { pt: "O problema", en: "The problem" },
    paragrafos: {
      pt: [
        "Dividir as despesas meio a meio pesa mais para quem ganha menos. Aqui a divisão é proporcional à renda de cada um, e o casal mantém contas individuais além da conjunta.",
      ],
      en: [
        "Splitting expenses fifty-fifty weighs more on whoever earns less. Here the split is proportional to each person's income, and the couple keeps individual accounts besides the joint one.",
      ],
    },
  },
  construido: {
    titulo: { pt: "O que foi construído", en: "What was built" },
    paragrafos: {
      pt: [
        "Sistema mobile first para um casal: contas individuais e conjunta, cartão de crédito com parcelas e fatura, recorrências, metas, planejamento e relatórios, com tema claro e escuro.",
      ],
      en: [
        "Mobile-first system for a couple: individual and joint accounts, credit card with installments and statement, recurring entries, goals, planning and reports, with light and dark themes.",
      ],
    },
    itens: [
      {
        rotulo: { pt: "Divisão", en: "Split" },
        texto: {
          pt: "Despesas repartidas em proporção à renda de cada pessoa.",
          en: "Expenses divided in proportion to each person's income.",
        },
      },
      {
        rotulo: { pt: "Cartão de crédito", en: "Credit card" },
        texto: { pt: "Parcelas e fatura.", en: "Installments and statement." },
      },
      {
        rotulo: { pt: "Planejamento", en: "Planning" },
        texto: {
          pt: "Recorrências, metas, planejamento e relatórios.",
          en: "Recurring entries, goals, planning and reports.",
        },
      },
    ],
  },
  dificil: {
    titulo: { pt: "Por que é difícil", en: "Why it is hard" },
    paragrafos: {
      pt: [
        "Parcelas e fatura do cartão pedem tratar uma compra como vários lançamentos em meses diferentes.",
        "A divisão proporcional à renda entra por cima: cada despesa precisa ser repartida segundo a renda de cada pessoa.",
      ],
      en: [
        "Card installments and statements call for treating one purchase as several entries in different months.",
        "The income-proportional split goes on top: each expense must be divided according to each person's income.",
      ],
    },
  },
  decisoes: {
    titulo: { pt: "Decisões técnicas", en: "Technical decisions" },
    paragrafos: { pt: [], en: [] },
    itens: [
      {
        rotulo: { pt: "Mobile first", en: "Mobile first" },
        texto: {
          pt: "As telas partem do celular e depois crescem para telas maiores.",
          en: "Screens start from the phone and then grow to larger screens.",
        },
      },
      {
        rotulo: { pt: "Dados do servidor", en: "Server data" },
        texto: {
          pt: "TanStack Query no front; gráficos com Recharts.",
          en: "TanStack Query on the front end; charts with Recharts.",
        },
      },
      {
        rotulo: { pt: "Testes", en: "Tests" },
        texto: {
          pt: "pytest no back-end e Vitest no front.",
          en: "pytest on the back end and Vitest on the front end.",
        },
      },
    ],
  },
  galeria: [printReservado, printReservado, printReservado, printReservado],
  stack: [
    { grupo: { pt: "Back-end", en: "Back end" }, itens: "FastAPI, SQLAlchemy" },
    {
      grupo: { pt: "Front-end", en: "Front end" },
      itens: "React 19, TypeScript, TanStack Query, Recharts",
    },
    { grupo: { pt: "Dados", en: "Data" }, itens: "MySQL" },
    { grupo: { pt: "Entrega", en: "Delivery" }, itens: "Docker" },
    { grupo: { pt: "Testes", en: "Tests" }, itens: "pytest, Vitest" },
  ],
  repositorio: {
    url: "https://github.com/MarcosMilezarek/gestao-gastos-familiares",
  },
  metadados: {
    titulo: { pt: "Gestão de Gastos", en: "Family Expense Management" },
    descricao: {
      pt: "Sistema mobile first para um casal controlar contas individuais e conjunta, com divisão das despesas proporcional à renda.",
      en: "Mobile-first system for a couple to manage individual and joint accounts, with expenses split in proportion to income.",
    },
    imagemOg: "/imagens/og/gestao-de-gastos.png",
  },
};
