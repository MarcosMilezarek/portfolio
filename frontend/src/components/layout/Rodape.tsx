'use client';

import Link from "next/link";
import type { Idioma } from "@/lib/idioma";
import { traduzir, rotaDoIdioma } from "@/lib/idioma";
import { itens, contatos } from "@/conteudo/navegacao";
import { rodape } from "@/conteudo/rodape";
import { AlternadorIdioma } from "./Cabecalho";

interface RodapeProps {
  idioma: Idioma;
}

export default function Rodape({ idioma }: RodapeProps) {
  const textoRotulos = rodape.rotulos;
  const credito = traduzir(rodape.credito, idioma);
  const assinatura = rodape.assinatura;

  return (
    <footer
      data-tom="escuro"
      className="tom-escuro bg-fundo text-tinta relative"
    >
      {/* Conteúdo principal do rodapé */}
      <div className="relative z-10 px-5 md:px-16 pt-32 pb-6 max-w-7xl mx-auto">
        {/* Três colunas: Navegação, Contato, Idioma */}
        <div className="flex flex-col md:flex-row gap-6 mb-14">
          {/* Navegação */}
          <div className="flex flex-col gap-2">
            <p className="rotulo text-esmaecida">
              {traduzir(textoRotulos.navegacao, idioma)}
            </p>
            <nav className="flex flex-col gap-1.5">
              {itens.map((item) => (
                <Link
                  key={item.id}
                  href={rotaDoIdioma(idioma, `/#${item.ancora}`)}
                  className="t-titulo-l inline-flex items-center py-1.5 hover:opacity-80 transition-opacity"
                >
                  {traduzir(
                    {
                      pt: item.textoPt,
                      en: item.textoEn,
                    },
                    idioma
                  )}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contato */}
          <div className="flex flex-col gap-2 flex-1">
            <p className="rotulo text-esmaecida">
              {traduzir(textoRotulos.contato, idioma)}
            </p>
            <nav className="flex flex-col gap-1.5">
              {contatos.map((contato) => (
                <a
                  key={contato.id}
                  href={contato.url}
                  target={
                    contato.url?.startsWith("http")
                      ? "_blank"
                      : undefined
                  }
                  rel={
                    contato.url?.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className="t-titulo-l inline-flex items-center py-1.5 hover:opacity-80 transition-opacity"
                >
                  {contato.texto}
                </a>
              ))}
            </nav>
          </div>

          {/* Idioma */}
          <div className="flex flex-col gap-5">
            <p className="rotulo text-esmaecida">
              {traduzir(textoRotulos.idioma, idioma)}
            </p>
            <AlternadorIdioma idioma={idioma} />
          </div>
        </div>

        {/* Crédito */}
        <p className="rotulo-s text-esmaecida mb-14">{credito}</p>
      </div>

      {/* Assinatura grande (Milezarek) */}
      <div
        className="absolute left-5 md:left-16 bottom-0 overflow-clip"
        style={{
          height: "clamp(50px, 75%, 220px)",
        }}
      >
        <p
          style={{
            fontSize: "clamp(70px, 20vw, 288px)",
            letterSpacing: "-0.04em",
            fontWeight: 500,
            lineHeight: 1,
            fontFamily: "var(--font-montserrat)",
          }}
        >
          {assinatura}
        </p>
      </div>
    </footer>
  );
}
