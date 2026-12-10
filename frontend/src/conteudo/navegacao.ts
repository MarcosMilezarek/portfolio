import type { Traduzido } from "@/lib/idioma";

export interface Ancora {
  id: string;
  textoPt: string;
  textoEn: string;
}

export interface ItemNavegacao {
  id: string;
  textoPt: string;
  textoEn: string;
  ancora: string;
}

export interface Contato {
  id: string;
  textoPt: string;
  textoEn: string;
  rotuloMono?: Traduzido<string>;
  url?: string;
  texto?: string;
}

export const ANCORAS: Ancora[] = [
  { id: "inicio", textoPt: "Início", textoEn: "Home" },
  { id: "projetos", textoPt: "Projetos", textoEn: "Projects" },
  { id: "sobre", textoPt: "Sobre", textoEn: "About" },
  { id: "contato", textoPt: "Contato", textoEn: "Contact" },
];

export const itens: ItemNavegacao[] = [
  {
    id: "inicio",
    textoPt: "Início",
    textoEn: "Home",
    ancora: "inicio",
  },
  {
    id: "projetos",
    textoPt: "Projetos",
    textoEn: "Projects",
    ancora: "projetos",
  },
  {
    id: "sobre",
    textoPt: "Sobre",
    textoEn: "About",
    ancora: "sobre",
  },
  {
    id: "contato",
    textoPt: "Contato",
    textoEn: "Contact",
    ancora: "contato",
  },
];

export const contatos: Contato[] = [
  {
    id: "email",
    textoPt: "E-mail",
    textoEn: "Email",
    rotuloMono: { pt: "E-mail", en: "EMAIL" },
    url: "mailto:marcosmilezarek@gmail.com",
    texto: "marcosmilezarek@gmail.com",
  },
  {
    id: "whatsapp",
    textoPt: "WhatsApp",
    textoEn: "WhatsApp",
    rotuloMono: { pt: "WhatsApp", en: "WHATSAPP" },
    url: "https://wa.me/5554981613303",
    texto: "WhatsApp",
  },
  {
    id: "linkedin",
    textoPt: "LinkedIn",
    textoEn: "LinkedIn",
    rotuloMono: { pt: "LinkedIn", en: "LINKEDIN" },
    url: "https://www.linkedin.com/in/marcosmilezarek",
    texto: "linkedin.com/in/marcosmilezarek",
  },
  {
    id: "github",
    textoPt: "GitHub",
    textoEn: "GitHub",
    rotuloMono: { pt: "GitHub", en: "GITHUB" },
    url: "https://github.com/MarcosMilezarek",
    texto: "github.com/MarcosMilezarek",
  },
];

export const textosCabecalho: Traduzido<{
  menu: string;
  fechar: string;
  vamosCconversar: string;
  disponivel: string;
}> = {
  pt: {
    menu: "MENU",
    fechar: "Fechar",
    vamosCconversar: "Vamos conversar",
    disponivel: "Disponível para vagas e freelas",
  },
  en: {
    menu: "MENU",
    fechar: "Close",
    vamosCconversar: "Let's talk",
    disponivel: "Available for jobs and freelance work",
  },
};
