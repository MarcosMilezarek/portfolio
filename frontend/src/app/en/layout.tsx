import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { montserrat, jetbrainsMono } from "@/app/fontes";
import { langHtml, caminhoPublico } from "@/lib/idioma";
import {
  urlSite,
  nomeSite,
  metadadosPaginaInicial,
  textosPaginaInicial,
} from "@/conteudo/metadados";
import "@/app/globals.css";
import { ProvedorMovimento } from "@/components/movimento/ProvedorMovimento";
import Carregamento from "@/components/layout/Carregamento";
import Cabecalho from "@/components/layout/Cabecalho";
import Rodape from "@/components/layout/Rodape";

const idioma = "en";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: metadadosPaginaInicial.en.titulo,
  description: metadadosPaginaInicial.en.descricao,
  alternates: {
    canonical: `${urlSite}/en/`,
    languages: {
      "pt-BR": `${urlSite}/`,
      en: `${urlSite}/en/`,
    },
  },
  openGraph: {
    title: metadadosPaginaInicial.en.titulo,
    description: metadadosPaginaInicial.en.descricao,
    url: `${urlSite}/en/`,
    siteName: nomeSite.en,
    locale: "en",
    type: "website",
    images: [
      {
        url: `${urlSite}/imagens/og/inicio.png`,
        width: 1200,
        height: 630,
        alt: nomeSite.en,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
  },
  icons: {
    icon: caminhoPublico("/icone.svg"),
  },
};

export default function EnLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang={langHtml(idioma)}
      suppressHydrationWarning
      className={`${montserrat.variable} ${jetbrainsMono.variable}`}
    >
      <body>
        <a href="#conteudo" className="sr-only">
          {textosPaginaInicial.pularParaConteudo.en}
        </a>
        <Carregamento />
        <ProvedorMovimento>
          <Cabecalho idioma={idioma} />
          {children}
          <Rodape idioma={idioma} />
        </ProvedorMovimento>
      </body>
    </html>
  );
}
