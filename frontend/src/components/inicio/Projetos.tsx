"use client";

import Image from "next/image";
import Link from "next/link";
import React from "react";
import { Idioma, traduzir, rotaDoIdioma, caminhoPublico } from "@/lib/idioma";
import { Moldura } from "@/components/comum/Moldura";
import { EspacoReservado } from "@/components/comum/EspacoReservado";
import { destaques, secundarios, secao } from "@/conteudo/inicio/projetos";
import { guardarRetangulo } from "@/lib/transicaoCaso";
import { useMovimento } from "@/components/movimento/ProvedorMovimento";
import { useProjetoEmFoco } from "./useProjetoEmFoco";

interface ProjetosProps {
  idioma: Idioma;
}

export default function Projetos({ idioma }: ProjetosProps) {
  const { emFoco, registrar } = useProjetoEmFoco(destaques.length);
  const { rolarAte } = useMovimento();

  const irAoProjeto = (slug: string) => {
    const alvo = document.getElementById(`projeto-${slug}`);
    if (alvo) rolarAte(alvo);
  };

  const handleClickGuardarRetangulo = (
    e: React.MouseEvent<HTMLAnchorElement>,
    slug: string
  ) => {
    if (
      e.button === 0 &&
      !e.ctrlKey &&
      !e.metaKey &&
      !e.shiftKey &&
      !e.altKey
    ) {
      const moldura = (e.currentTarget as HTMLElement).querySelector(
        "[data-print-alvo]"
      ) as Element | null;
      if (moldura) {
        guardarRetangulo(slug, moldura);
      }
    }
  };

  return (
    <section
      id="projetos"
      data-tom="escuro"
      className="tom-escuro bg-fundo text-tinta py-32 px-5 lg:px-16"
    >
      {/* Mobile title and compact index */}
      <div className="lg:hidden mb-8 flex flex-col gap-6 min-w-0">
        <h2
          data-revelar
          className="t-titulo-l text-tinta"
        >
          {traduzir(secao.titulo, idioma)}
        </h2>
        <div className="flex gap-3 items-center overflow-x-auto pb-2 min-w-0">
          {destaques.map((projeto, indice) => (
            <button
              key={projeto.slug}
              type="button"
              onClick={() => irAoProjeto(projeto.slug)}
              className={`shrink-0 px-3 py-2 min-h-11 text-sm font-medium rounded transition-colors ${
                indice === emFoco
                  ? "bg-acento text-sobre-acento"
                  : "bg-superficie text-esmaecida border border-linha"
              }`}
              aria-current={indice === emFoco ? "true" : undefined}
            >
              {traduzir(projeto.nome, idioma)}
            </button>
          ))}
        </div>
      </div>

      <div className="flex gap-8 lg:gap-16 items-start min-w-0">
        {/* Left sidebar - sticky (desktop only) */}
        <div className="hidden lg:flex flex-col gap-10 flex-shrink-0 sticky top-32">
          <h2
            data-revelar
            className="t-display-m text-tinta whitespace-nowrap"
          >
            {traduzir(secao.titulo, idioma)}
          </h2>

          {/* Index */}
          <div className="flex flex-col gap-0">
            {destaques.map((projeto, indice) => (
              <button
                key={projeto.slug}
                type="button"
                onClick={() => irAoProjeto(projeto.slug)}
                className="border-b border-linha flex gap-3 items-center py-3.5 px-0 text-left"
                aria-current={indice === emFoco ? "true" : undefined}
              >
                {/* Marker */}
                <span
                  className={`shrink-0 size-2.5 ${
                    indice === emFoco ? "bg-acento" : "hidden"
                  }`}
                  aria-hidden="true"
                />
                <span
                  className={`shrink-0 size-2.5 ${
                    indice === emFoco ? "hidden" : ""
                  }`}
                  aria-hidden="true"
                />

                {/* Thumbnail */}
                <span className="block relative bg-superficie border border-linha h-12 w-24 shrink-0 overflow-hidden">
                  {"arquivo" in projeto.print && (
                    <Image
                      src={caminhoPublico(projeto.print.arquivo)}
                      alt=""
                      fill
                      sizes="96px"
                      className="object-cover"
                    />
                  )}
                </span>

                {/* Text */}
                <span className="flex flex-col gap-1 flex-1 min-w-0">
                  <span
                    className={`block t-titulo-m whitespace-nowrap overflow-hidden text-ellipsis ${
                      indice === emFoco ? "text-tinta" : "text-esmaecida"
                    }`}
                  >
                    {traduzir(projeto.nome, idioma)}
                  </span>
                  <span
                    className={`block rotulo-s whitespace-nowrap overflow-hidden text-ellipsis ${
                      indice === emFoco ? "text-tinta" : "text-esmaecida"
                    }`}
                  >
                    {traduzir(projeto.rotulo, idioma)}
                  </span>
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Right column - projects content */}
        <div className="flex flex-col gap-8 flex-1 min-w-0">
          {/* Featured projects */}
          {destaques.map((projeto, indice) => (
            <div
              key={projeto.slug}
              id={`projeto-${projeto.slug}`}
              ref={registrar(indice)}
              className="flex flex-col gap-6 min-w-0"
            >
              {/* Print frame with optional overlay */}
              <div className="relative w-full min-w-0">
                <Link
                  href={rotaDoIdioma(idioma, `/projetos/${projeto.slug}/`)}
                  className="block relative group"
                  onClick={(e) => handleClickGuardarRetangulo(e, projeto.slug)}
                  aria-label={
                    projeto.print && "arquivo" in projeto.print
                      ? `${traduzir(projeto.textoVerCaso, idioma)}: ${traduzir(projeto.nome, idioma)}`
                      : undefined
                  }
                >
                  <Moldura
                    tipo={projeto.moldura}
                    proporcao={
                      projeto.print && "arquivo" in projeto.print
                        ? `${projeto.print.largura} / ${projeto.print.altura}`
                        : undefined
                    }
                    className="w-full"
                    data-print-alvo=""
                  >
                    {projeto.print && "arquivo" in projeto.print ? (
                      <Image
                        src={caminhoPublico(projeto.print.arquivo)}
                        alt={traduzir(projeto.print.alt, idioma)}
                        fill
                        className="object-cover object-top [transition:scale_var(--dur-zoom)_var(--curva-zoom)] will-change-[scale] group-hover:scale-[var(--escala-zoom)] group-focus-visible:scale-[var(--escala-zoom)]"
                      />
                    ) : (
                      <>
                        <EspacoReservado
                          rotulo={traduzir(projeto.print.rotulo, idioma)}
                          detalhe={
                            projeto.print.detalhe
                              ? traduzir(projeto.print.detalhe, idioma)
                              : undefined
                          }
                        />
                        <span className="sr-only">
                          . {traduzir(projeto.textoVerCaso, idioma)}: {traduzir(projeto.nome, idioma)}
                        </span>
                      </>
                    )}
                  </Moldura>
                </Link>

                {/* Mobile overlay for TeamUp */}
                {projeto.telaSobreposta &&
                  "arquivo" in projeto.telaSobreposta && (
                    <div className="absolute bottom-6 right-6 w-[26%]">
                      <Moldura
                        tipo="celular"
                        proporcao={`${projeto.telaSobreposta.largura} / ${projeto.telaSobreposta.altura}`}
                        className="shadow-lg"
                      >
                        <Image
                          src={caminhoPublico(projeto.telaSobreposta.arquivo)}
                          alt={traduzir(projeto.telaSobreposta.alt, idioma)}
                          fill
                          className="object-cover object-top"
                        />
                      </Moldura>
                    </div>
                  )}
              </div>

              {/* Legend - label, name, and link */}
              <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-6 px-5 lg:px-0 min-w-0">
                <div className="flex flex-col gap-1.5 min-w-0">
                  <p className="rotulo text-esmaecida">
                    {traduzir(projeto.rotulo, idioma)}
                  </p>
                  <p className="t-titulo-l text-tinta">
                    {traduzir(projeto.nome, idioma)}
                  </p>
                </div>

                {/* Ver caso link */}
                <Link
                  href={rotaDoIdioma(idioma, `/projetos/${projeto.slug}/`)}
                  className="flex gap-2 items-center min-h-11 lg:flex-shrink-0"
                  onClick={(e) => handleClickGuardarRetangulo(e, projeto.slug)}
                >
                  <span className="rotulo text-tinta min-w-0 break-words">
                    {traduzir(projeto.textoVerCaso, idioma)}: {traduzir(projeto.nome, idioma)}
                  </span>
                  <svg
                    className="w-4 h-4 flex-shrink-0 text-tinta"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                    />
                  </svg>
                </Link>
              </div>
            </div>
          ))}

          {/* Secondary projects */}
          <div className="mt-8 lg:mt-16 flex flex-col gap-6 lg:gap-8 px-5 lg:px-0">
            <h3 className="t-titulo-m text-tinta lg:hidden">
              {idioma === "pt" ? "Outros projetos" : "Other projects"}
            </h3>

            {secundarios.map((projeto) => (
              <div
                key={projeto.url}
                className="flex flex-col gap-2 lg:gap-3 border-b border-linha pb-6 lg:pb-8"
              >
                <p className="t-titulo-s text-tinta">{projeto.nome}</p>
                <p className="t-corpo-s text-esmaecida">
                  {traduzir(projeto.frase, idioma)}
                </p>
                <a
                  href={projeto.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rotulo text-tinta hover:text-tinta break-all"
                >
                  {projeto.url.replace("https://", "")}
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
