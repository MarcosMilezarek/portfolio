import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import {
  caminhoPublico,
  rotaDoIdioma,
  traduzir,
  type Idioma,
  type ItemVisual,
} from "@/lib/idioma";
import { Botao } from "@/components/comum/Botao";
import { EspacoReservado } from "@/components/comum/EspacoReservado";
import { Moldura } from "@/components/comum/Moldura";
import DiagramaArquiteturaTeamUp from "@/components/diagramas/DiagramaArquiteturaTeamUp";
import { TomDaRolagem } from "@/components/movimento/TomDaRolagem";
import { textosCaso } from "@/conteudo/casos";
import type { Caso, SecaoTexto } from "@/conteudo/casos/tipos";
import AberturaDoCaso from "./AberturaDoCaso";

interface PaginaCasoProps {
  caso: Caso;
  idioma: Idioma;
}

function Bloco({
  indice,
  titulos,
  className = "",
  children,
}: {
  indice: number;
  titulos: string[];
  className?: string;
  children: ReactNode;
}) {
  const escuro = indice % 2 === 0;
  return (
    <section
      data-tom={escuro ? "escuro" : "claro"}
      data-abertura-resto=""
      aria-labelledby={titulos.join(" ")}
      className={`${escuro ? "tom-escuro" : "tom-claro"} bg-fundo text-tinta py-20 lg:py-32 px-5 lg:px-16 ${className}`}
    >
      <div className="max-w-[1440px] mx-auto">{children}</div>
    </section>
  );
}

function Visual({ item, idioma }: { item: ItemVisual; idioma: Idioma }) {
  if ("arquivo" in item) {
    return (
      <Image
        src={caminhoPublico(item.arquivo)}
        alt={traduzir(item.alt, idioma)}
        fill
        sizes="(min-width: 1024px) 1312px, 100vw"
        className="object-cover object-top"
      />
    );
  }
  return (
    <EspacoReservado
      rotulo={traduzir(item.rotulo, idioma)}
      detalhe={item.detalhe ? traduzir(item.detalhe, idioma) : undefined}
      className="w-full h-full"
    />
  );
}

function proporcaoDe(item: ItemVisual): string | undefined {
  return "arquivo" in item ? `${item.largura} / ${item.altura}` : undefined;
}

function LinkVoltar({ idioma }: { idioma: Idioma }) {
  return (
    <Link
      href={rotaDoIdioma(idioma, "/#projetos")}
      className="inline-flex gap-2 items-center min-h-11"
    >
      <svg
        className="w-4 h-4 shrink-0"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18"
        />
      </svg>
      <span className="rotulo">{traduzir(textosCaso, idioma).voltar}</span>
    </Link>
  );
}

function TextoDaSecao({
  secao,
  id,
  idioma,
}: {
  secao: SecaoTexto;
  id: string;
  idioma: Idioma;
}) {
  const paragrafos = traduzir(secao.paragrafos, idioma);
  return (
    <div className="flex flex-col gap-6 lg:gap-7 min-w-0">
      <h2 id={id} data-revelar className="t-display-m">
        {traduzir(secao.titulo, idioma)}
      </h2>
      {paragrafos.map((paragrafo) => (
        <p key={paragrafo} className="t-corpo-l">
          {paragrafo}
        </p>
      ))}
      {secao.subsecoes?.map((subsecao) => (
        <div
          key={traduzir(subsecao.rotulo, idioma)}
          className="flex flex-col gap-4 border-t border-linha pt-6"
        >
          <h3 className="rotulo text-esmaecida">
            {traduzir(subsecao.rotulo, idioma)}
          </h3>
          {traduzir(subsecao.paragrafos, idioma).map((paragrafo) => (
            <p key={paragrafo} className="t-corpo-m">
              {paragrafo}
            </p>
          ))}
        </div>
      ))}
      {secao.itens && (
        <ul className="border-t border-linha">
          {secao.itens.map((item) => (
            <li
              key={traduzir(item.rotulo, idioma)}
              className="flex flex-col gap-2 lg:flex-row lg:gap-6 py-5 border-b border-linha"
            >
              <h3 className="rotulo text-esmaecida lg:w-[200px] lg:shrink-0">
                {traduzir(item.rotulo, idioma)}
              </h3>
              <p className="t-corpo-m flex-1 min-w-0">
                {traduzir(item.texto, idioma)}
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function PaginaCaso({ caso, idioma }: PaginaCasoProps) {
  const textos = traduzir(textosCaso, idioma);
  const id = (nome: string) => `${nome}-${caso.slug}`;
  const temDiagrama = caso.diagrama === "arquitetura-teamup";

  return (
    <main id="conteudo">
      <AberturaDoCaso slug={caso.slug}>
        <section
          data-tom="escuro"
          aria-labelledby={id("titulo")}
          className="tom-escuro bg-fundo text-tinta pt-28 lg:pt-32 pb-16 lg:pb-24 px-5 lg:px-16"
        >
          <div className="max-w-[1440px] mx-auto flex flex-col gap-10 lg:gap-14">
            <div data-abertura-resto="" className="flex flex-col gap-4">
              <LinkVoltar idioma={idioma} />
              <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
                <div className="flex flex-col gap-3 min-w-0">
                  <p className="rotulo text-esmaecida">
                    {traduzir(caso.rotulo, idioma)}
                  </p>
                  <h1 id={id("titulo")} className="t-display-l">
                    {traduzir(caso.nome, idioma)}
                  </h1>
                </div>
                <p className="t-corpo-m lg:max-w-[432px]">
                  {traduzir(caso.resumo, idioma)}
                </p>
              </div>
            </div>
            <Moldura
              tipo={caso.moldura}
              proporcao={proporcaoDe(caso.topo)}
              className={
                caso.moldura === "celular"
                  ? "w-full max-w-[320px] mx-auto"
                  : "w-full"
              }
              data-print-alvo=""
            >
              <Visual item={caso.topo} idioma={idioma} />
            </Moldura>
          </div>
        </section>

        <Bloco indice={1} titulos={[id("problema"), id("construido")]}>
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <TextoDaSecao
              secao={caso.problema}
              id={id("problema")}
              idioma={idioma}
            />
            <TextoDaSecao
              secao={caso.construido}
              id={id("construido")}
              idioma={idioma}
            />
          </div>
        </Bloco>

        <Bloco indice={2} titulos={[id("dificil"), id("decisoes")]}>
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <TextoDaSecao
              secao={caso.dificil}
              id={id("dificil")}
              idioma={idioma}
            />
            <TextoDaSecao
              secao={caso.decisoes}
              id={id("decisoes")}
              idioma={idioma}
            />
          </div>
        </Bloco>

        <Bloco indice={3} titulos={[id("galeria")]}>
          <div className="flex flex-col gap-10">
            <h2 id={id("galeria")} data-revelar className="t-display-m">
              {textos.galeria}
            </h2>
            <ul className="grid gap-10 md:grid-cols-2 lg:gap-12 items-start">
              {caso.galeria.map((item, posicao) => (
                <li key={posicao}>
                  <figure className="flex flex-col gap-3">
                    <Moldura
                      tipo={item.moldura}
                      proporcao={proporcaoDe(item.visual)}
                      className={
                        item.moldura === "celular"
                          ? "w-full max-w-[260px] mx-auto"
                          : "w-full"
                      }
                    >
                      <Visual item={item.visual} idioma={idioma} />
                    </Moldura>
                    <figcaption className="rotulo text-esmaecida">
                      {traduzir(item.legenda, idioma)}
                    </figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          </div>
        </Bloco>

        {temDiagrama && (
          <Bloco indice={4} titulos={[id("arquitetura")]}>
            <div className="grid gap-10 lg:grid-cols-2 lg:gap-16 items-start">
              <h2 id={id("arquitetura")} data-revelar className="t-display-m">
                {textos.arquitetura}
              </h2>
              <DiagramaArquiteturaTeamUp
                idioma={idioma}
                className="w-full max-w-[560px]"
              />
            </div>
          </Bloco>
        )}

        <Bloco
          indice={temDiagrama ? 5 : 4}
          titulos={[id("stack"), id("repositorio")]}
        >
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div className="flex flex-col gap-6 min-w-0">
              <h2 id={id("stack")} data-revelar className="t-display-m">
                {textos.stack}
              </h2>
              <ul className="border-t border-linha">
                {caso.stack.map((grupo) => (
                  <li
                    key={traduzir(grupo.grupo, idioma)}
                    className="flex flex-col gap-2 lg:flex-row lg:gap-6 py-5 border-b border-linha"
                  >
                    <span className="rotulo text-esmaecida lg:w-[200px] lg:shrink-0">
                      {traduzir(grupo.grupo, idioma)}
                    </span>
                    <span className="t-corpo-m flex-1 min-w-0">
                      {grupo.itens}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col gap-6 items-start min-w-0">
              <h2 id={id("repositorio")} data-revelar className="t-display-m">
                {textos.repositorio}
              </h2>
              {caso.repositorio && (
                <Botao href={caso.repositorio.url} externo>
                  {textos.verNoGithub}
                </Botao>
              )}
              {caso.notaRepositorio && (
                <p className="t-corpo-m">
                  {traduzir(caso.notaRepositorio, idioma)}
                </p>
              )}
              <LinkVoltar idioma={idioma} />
            </div>
          </div>
        </Bloco>
      </AberturaDoCaso>
      <TomDaRolagem />
    </main>
  );
}
