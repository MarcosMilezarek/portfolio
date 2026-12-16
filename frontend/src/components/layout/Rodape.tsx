'use client';

import Link from "next/link";
import type { Idioma } from "@/lib/idioma";
import { traduzir, rotaDoIdioma } from "@/lib/idioma";
import { itens, contatos } from "@/conteudo/navegacao";
import { rodape } from "@/conteudo/rodape";
import { AlternadorIdioma } from "./Cabecalho";
import { Marquee } from "@/components/ui/marquee";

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
      {/* Faixa de tecnologias */}
      <div data-revelar-item="opacidade" className="[transition-duration:var(--dur-media)]! border-b border-linha py-5 md:py-6 has-[:focus-visible]:outline-2 has-[:focus-visible]:-outline-offset-2 has-[:focus-visible]:outline-tinta">
        <Marquee
          duration={40}
          direction="left"
          fade
          fadeAmount={10}
          pauseOnHover
          rotuloLista={traduzir(rodape.rotuloStacks, idioma)}
          role="group"
          aria-label={traduzir(rodape.rotuloStacks, idioma)}
          tabIndex={0}
          className="t-titulo-m text-esmaecida"
        >
          {rodape.stacks.map((nome) => (
            <li key={nome} className="flex items-center gap-6 pr-6">
              <span>{nome}</span>
              <span aria-hidden="true" className="size-2 shrink-0 bg-linha-forte" />
            </li>
          ))}
        </Marquee>
      </div>

      {/* Conteúdo principal do rodapé */}
      <div className="relative z-10 px-5 md:px-16 pt-16 pb-[max(3.5rem,calc(min(20vw,288px)*0.75+2rem))] max-w-7xl mx-auto">
        {/* Três colunas: Navegação, Contato, Idioma */}
        <div className="flex flex-col md:flex-row gap-6 mb-14">
          {/* Navegação */}
          <div className="flex flex-col gap-2">
            <p className="rotulo text-esmaecida">
              {traduzir(textoRotulos.navegacao, idioma)}
            </p>
            <nav aria-label={traduzir(textoRotulos.navegacao, idioma)}>
              <ul className="flex flex-col gap-1.5">
                {itens.map((item) => (
                  <li key={item.id}>
                    <Link
                      href={rotaDoIdioma(idioma, `/#${item.ancora}`)}
                      className="t-titulo-l inline-flex items-center py-1.5 hover:opacity-80 transition-opacity"
                    >
                      {traduzir(item.rotulo, idioma)}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Contato */}
          <div className="flex flex-col gap-2 flex-1">
            <p className="rotulo text-esmaecida">
              {traduzir(textoRotulos.contato, idioma)}
            </p>
            <ul className="flex flex-col gap-1.5">
              {contatos.map((contato) => (
                <li key={contato.id}>
                  <a
                    href={contato.href}
                    target={contato.externo ? "_blank" : undefined}
                    rel={
                      contato.externo
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="t-titulo-l inline-flex items-center py-1.5 hover:opacity-80 transition-opacity"
                  >
                    {contato.textoVisivel}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Idioma */}
          <div className="flex flex-col gap-5">
            <p className="rotulo text-esmaecida">
              {traduzir(textoRotulos.idioma, idioma)}
            </p>
            <AlternadorIdioma idioma={idioma} rodape />
          </div>
        </div>

        {/* Crédito */}
        <p className="rotulo-s text-esmaecida mb-14">{credito}</p>
      </div>

      {/* Assinatura grande (Milezarek) */}
      <div
        className="absolute left-5 md:left-16 bottom-0 overflow-clip"
        style={{
          height: "min(220px, clamp(70px, 20vw, 288px))",
        }}
      >
        <p
          style={{
            fontSize: "clamp(70px, 20vw, 288px)",
            letterSpacing: "-0.03em",
            fontWeight: 500,
            lineHeight: 1,
            fontFamily: "var(--font-sans)",
          }}
        >
          {assinatura}
        </p>
      </div>
    </footer>
  );
}
