import type { Traduzido, ImagemArquivo } from "@/lib/idioma";

export const hero = {
  frase: {
    pt: "Do problema de negócio ao sistema funcionando.",
    en: "From business problem to working system.",
  } as Traduzido<string>,

  cargoLocal: {
    pt: "Desenvolvedor full-stack, Java e React, Erechim/RS",
    en: "Full-stack developer, Java and React, Erechim, RS, Brazil",
  } as Traduzido<string>,

  botoes: {
    entrarEmContato: {
      pt: "Entrar em contato",
      en: "Get in touch",
    } as Traduzido<string>,
    verProjetos: {
      pt: "Ver projetos",
      en: "See projects",
    } as Traduzido<string>,
  },

  stack: "Java · Spring Boot · React · MySQL · Python · Docker",

  imagem: {
    arquivo: "/imagens/ada-lovelace-recorte.png",
    largura: 974,
    altura: 1400,
    alt: {
      pt: "Retrato de Ada Lovelace, aquarela de Alfred Edward Chalon, c. 1840. Domínio público.",
      en: "Portrait of Ada Lovelace, watercolor by Alfred Edward Chalon, c. 1840. Public domain.",
    } as Traduzido<string>,
  } as ImagemArquivo,

  procedencia: {
    titulo: "Portrait of Ada King, Countess of Lovelace (Ada Lovelace)",
    url: "https://commons.wikimedia.org/wiki/File:Ada_Lovelace_portrait.jpg",
    autor: "Alfred Edward Chalon",
    data: "c. 1840",
    licenca: "Domínio público",
    dimensoesOriginais: "2439 x 3504 pixels",
    descricao: "fundo removido por processamento local",
  },
};
