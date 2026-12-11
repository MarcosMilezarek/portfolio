import type { Metadata } from "next";
import { nomeSite, urlSite } from "@/conteudo/metadados";
import type { Caso } from "@/conteudo/casos/tipos";
import { rotaDoIdioma, traduzir, type Idioma } from "./idioma";

export function construirMetadadosCaso(caso: Caso, idioma: Idioma): Metadata {
  const outroIdioma: Idioma = idioma === "pt" ? "en" : "pt";
  const caminho = (alvo: Idioma) =>
    `${urlSite}${rotaDoIdioma(alvo, `/projetos/${caso.slug}/`)}`;

  const titulo = `${traduzir(caso.nome, idioma)} | ${traduzir(nomeSite, idioma)}`;
  const descricao = traduzir(caso.metadados.descricao, idioma);
  const url = caminho(idioma);

  return {
    title: titulo,
    description: descricao,
    alternates: {
      canonical: url,
      languages: {
        [idioma === "pt" ? "pt-BR" : "en"]: url,
        [outroIdioma === "pt" ? "pt-BR" : "en"]: caminho(outroIdioma),
      },
    },
    openGraph: {
      title: titulo,
      description: descricao,
      url,
      siteName: traduzir(nomeSite, idioma),
      locale: idioma === "pt" ? "pt_BR" : "en",
      type: "website",
      images: [
        {
          url: `${urlSite}${caso.metadados.imagemOg}`,
          width: 1200,
          height: 630,
          alt: traduzir(caso.nome, idioma),
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: titulo,
      description: descricao,
      images: [`${urlSite}${caso.metadados.imagemOg}`],
    },
  };
}
