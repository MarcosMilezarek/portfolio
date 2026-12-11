"use client";

import type { Idioma } from "@/lib/idioma";
import { traduzir, caminhoPublico } from "@/lib/idioma";
import { contato } from "@/conteudo/inicio/contato";
import { contatos } from "@/conteudo/navegacao";
import { EspacoReservado } from "@/components/comum/EspacoReservado";
import { Botao } from "@/components/comum/Botao";

interface ContatoProps {
  idioma: Idioma;
}

export default function Contato({ idioma }: ContatoProps) {
  const emailContato = contatos.find((c) => c.id === "email");

  return (
    <section
      id="contato"
      data-tom="claro"
      className="tom-claro bg-fundo text-tinta py-32 px-5 lg:px-16 min-h-screen"
      aria-labelledby="titulo-contato"
    >
      {/* Desktop layout: title + contacts + actions left, photo right */}
      <div className="max-w-6xl mx-auto hidden lg:flex gap-24 items-start">
        <div className="flex-1 min-w-0 flex flex-col gap-12">
          {/* Title */}
          <h2
            id="titulo-contato"
            data-revelar
            className="t-display-l text-tinta"
          >
            {traduzir(contato.titulo, idioma)}
          </h2>

          {/* Contact lines */}
          <div className="flex flex-col">
            {contatos.map((contato, index) => (
              <a
                key={contato.id}
                href={contato.href}
                target={contato.href.startsWith("https") ? "_blank" : undefined}
                rel={contato.href.startsWith("https") ? "noopener noreferrer" : undefined}
                className={`flex gap-6 items-center py-[22px] border-t border-linha ${
                  index === contatos.length - 1 ? "border-b" : ""
                }`}
              >
                {/* Label */}
                <div className="w-[140px] flex-shrink-0">
                  <p className="rotulo text-esmaecida">
                    {contato.rotuloMono && traduzir(contato.rotuloMono, idioma)}
                  </p>
                </div>

                {/* Text */}
                <p className="flex-1 min-w-0 t-titulo-l text-tinta">
                  {contato.textoVisivel}
                </p>

                {/* Arrow icon */}
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  className="flex-shrink-0 text-tinta"
                  aria-hidden="true"
                >
                  <line
                    x1="1"
                    y1="8"
                    x2="15"
                    y2="8"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  />
                  <line
                    x1="8"
                    y1="1"
                    x2="15"
                    y2="8"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  />
                  <line
                    x1="8"
                    y1="15"
                    x2="15"
                    y2="8"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  />
                </svg>
              </a>
            ))}
          </div>

          {/* Actions: button + curriculum */}
          <div className="flex gap-4 items-start">
            <Botao href={emailContato?.href}>
              {traduzir(contato.textosBotao.escrever, idioma)}
            </Botao>

            {contato.curriculo.arquivo === null ? (
              <EspacoReservado
                rotulo={traduzir(contato.curriculo.rotuloIndisponivel, idioma)}
                detalhe={traduzir(contato.curriculo.detalhe, idioma)}
                desativado={true}
                className="w-[360px] h-24"
              />
            ) : (
              <Botao
                href={caminhoPublico(contato.curriculo.arquivo)}
                download={true}
                variante="secundario"
              >
                {traduzir(contato.curriculo.rotuloDisponivel, idioma)}
              </Botao>
            )}
          </div>
        </div>

        {/* Photo */}
        <div className="flex-shrink-0">
          <EspacoReservado
            rotulo={traduzir(contato.foto.rotulo, idioma)}
            detalhe={traduzir(contato.foto.detalhe, idioma)}
            className="w-[360px] h-[520px]"
          />
        </div>
      </div>

      {/* Mobile layout: title beside photo, contacts and actions below */}
      <div className="lg:hidden max-w-2xl mx-auto flex flex-col gap-6">
        {/* Title and photo */}
        <div className="flex gap-4 items-start">
          <h2
            data-revelar
            className="t-display-m text-tinta flex-1"
          >
            {traduzir(contato.titulo, idioma)}
          </h2>

          <div className="flex-shrink-0 mt-2">
            <EspacoReservado
              rotulo={traduzir(contato.foto.rotulo, idioma)}
              detalhe={traduzir(contato.foto.detalhe, idioma)}
              className="w-[120px] h-44"
            />
          </div>
        </div>

        {/* Contact lines */}
        <div className="flex flex-col">
          {contatos.map((contato, index) => (
            <a
              key={contato.id}
              href={contato.href}
              target={contato.href.startsWith("https") ? "_blank" : undefined}
              rel={contato.href.startsWith("https") ? "noopener noreferrer" : undefined}
              className={`flex flex-col gap-1 py-[14px] border-t border-linha ${
                index === contatos.length - 1 ? "border-b" : ""
              }`}
            >
              {/* Label */}
              <p className="rotulo text-esmaecida">
                {contato.rotuloMono && traduzir(contato.rotuloMono, idioma)}
              </p>

              {/* Text with arrow */}
              <div className="flex gap-3 items-center">
                <p className="flex-1 min-w-0 t-corpo-m text-tinta break-words">
                  {contato.textoVisivel}
                </p>

                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  className="flex-shrink-0 text-tinta"
                  aria-hidden="true"
                >
                  <line
                    x1="1"
                    y1="8"
                    x2="15"
                    y2="8"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  />
                  <line
                    x1="8"
                    y1="1"
                    x2="15"
                    y2="8"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  />
                  <line
                    x1="8"
                    y1="15"
                    x2="15"
                    y2="8"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  />
                </svg>
              </div>
            </a>
          ))}
        </div>

        {/* Actions: button and curriculum */}
        <div className="flex flex-col gap-4">
          <Botao href={emailContato?.href}>
            {traduzir(contato.textosBotao.escrever, idioma)}
          </Botao>

          {contato.curriculo.arquivo === null ? (
            <EspacoReservado
              rotulo={traduzir(contato.curriculo.rotuloIndisponivel, idioma)}
              detalhe={traduzir(contato.curriculo.detalhe, idioma)}
              desativado={true}
              className="w-full h-20"
            />
          ) : (
            <Botao
              href={caminhoPublico(contato.curriculo.arquivo)}
              download={true}
              variante="secundario"
            >
              {traduzir(contato.curriculo.rotuloDisponivel, idioma)}
            </Botao>
          )}
        </div>
      </div>
    </section>
  );
}
