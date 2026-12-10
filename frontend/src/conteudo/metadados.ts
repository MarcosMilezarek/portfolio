import type { Traduzido } from "@/lib/idioma";

export const urlSite = "https://marcosmilezarek.github.io/portfolio";

export const nomeSite: Traduzido<string> = {
  pt: "Marcos Milezarek",
  en: "Marcos Milezarek",
};

export const metadadosPaginaInicial: Traduzido<{
  titulo: string;
  descricao: string;
}> = {
  pt: {
    titulo: "Marcos Milezarek - Desenvolvedor Full-Stack",
    descricao:
      "Full-stack desenvolvedor em Java, React e MySQL. Veja meus projetos e entre em contato.",
  },
  en: {
    titulo: "Marcos Milezarek - Full-Stack Developer",
    descricao:
      "Full-stack developer in Java, React and MySQL. Check out my projects and get in touch.",
  },
};

export const textosPaginaInicial = {
  pularParaConteudo: {
    pt: "Pular para o conteúdo",
    en: "Skip to content",
  },
  naoEncontrada: {
    titulo: {
      pt: "Página não encontrada",
      en: "Page not found",
    },
    descricao: {
      pt: "Desculpe, a página que você procura não existe.",
      en: "Sorry, the page you are looking for does not exist.",
    },
    voltar: {
      pt: "Voltar para o início",
      en: "Back to home",
    },
  },
};
