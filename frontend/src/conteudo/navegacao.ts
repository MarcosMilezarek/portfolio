import type { Traduzido } from "@/lib/idioma";

export const ANCORAS = {
  inicio: "inicio",
  sobre: "sobre",
  projetos: "projetos",
  comoTrabalho: "como-trabalho",
  oQueVem: "o-que-vem",
  trajetoria: "trajetoria",
  perguntas: "perguntas",
  contato: "contato",
} as const;

export interface ItemNavegacao {
  id: "inicio" | "projetos" | "sobre" | "contato";
  rotulo: Traduzido<string>;
  ancora: string;
}

export interface Contato {
  id: "email" | "whatsapp" | "linkedin" | "github";
  rotulo: string;
  textoVisivel: string;
  href: string;
  externo: boolean;
  rotuloMono?: Traduzido<string>;
}

export const itens: ItemNavegacao[] = [
  {
    id: "inicio",
    rotulo: { pt: "Início", en: "Home" },
    ancora: ANCORAS.inicio,
  },
  {
    id: "projetos",
    rotulo: { pt: "Projetos", en: "Projects" },
    ancora: ANCORAS.projetos,
  },
  {
    id: "sobre",
    rotulo: { pt: "Sobre", en: "About" },
    ancora: ANCORAS.sobre,
  },
  {
    id: "contato",
    rotulo: { pt: "Contato", en: "Contact" },
    ancora: ANCORAS.contato,
  },
];

export const contatos: Contato[] = [
  {
    id: "email",
    rotulo: "Email",
    textoVisivel: "marcosmilezarek@gmail.com",
    href: "mailto:marcosmilezarek@gmail.com",
    externo: false,
    rotuloMono: { pt: "E-mail", en: "EMAIL" },
  },
  {
    id: "whatsapp",
    rotulo: "WhatsApp",
    textoVisivel: "WhatsApp",
    href: "https://wa.me/5554981613303",
    externo: true,
    rotuloMono: { pt: "WhatsApp", en: "WHATSAPP" },
  },
  {
    id: "linkedin",
    rotulo: "LinkedIn",
    textoVisivel: "linkedin.com/in/marcosmilezarek",
    href: "https://www.linkedin.com/in/marcosmilezarek",
    externo: true,
    rotuloMono: { pt: "LinkedIn", en: "LINKEDIN" },
  },
  {
    id: "github",
    rotulo: "GitHub",
    textoVisivel: "github.com/MarcosMilezarek",
    href: "https://github.com/MarcosMilezarek",
    externo: true,
    rotuloMono: { pt: "GitHub", en: "GITHUB" },
  },
];

export const textosCabecalho: Traduzido<{
  logoAcessivel: string;
  menu: string;
  fechar: string;
  vamosCconversar: string;
  disponivel: string;
}> = {
  pt: {
    logoAcessivel: "Marcos Milezarek - Ir para a página inicial",
    menu: "MENU",
    fechar: "Fechar",
    vamosCconversar: "Vamos conversar",
    disponivel: "Disponível para vagas e freelas",
  },
  en: {
    logoAcessivel: "Marcos Milezarek - Go to home page",
    menu: "MENU",
    fechar: "Close",
    vamosCconversar: "Let's talk",
    disponivel: "Available for jobs and freelance work",
  },
};
