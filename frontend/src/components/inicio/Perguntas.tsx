"use client";

import { useState, useId } from "react";
import type { Idioma } from "@/lib/idioma";
import { traduzir } from "@/lib/idioma";
import { secao, perguntas } from "@/conteudo/inicio/perguntas";

interface PerguntasProps {
  idioma: Idioma;
}

export default function Perguntas({ idioma }: PerguntasProps) {
  const idBase = useId();
  const [abertos, setAbertos] = useState<boolean[]>(new Array(perguntas.length).fill(false));

  const alternarPergunta = (indice: number) => {
    setAbertos((prev) => {
      const novo = [...prev];
      novo[indice] = !novo[indice];
      return novo;
    });
  };

  return (
    <section
      id="perguntas"
      data-tom="escuro"
      className="tom-escuro bg-fundo text-tinta py-32 px-5 lg:px-16 min-h-screen"
      aria-labelledby={`${idBase}-titulo`}
    >
      <div className="max-w-6xl mx-auto">
        <div className="lg:flex gap-24">
          {/* Title */}
          <div className="flex-shrink-0 w-full lg:w-96 mb-12 lg:mb-0">
            <h2
              id={`${idBase}-titulo`}
              data-revelar
              className="t-display-m lg:whitespace-nowrap text-tinta"
            >
              {traduzir(secao.titulo, idioma)}
            </h2>
          </div>

          {/* Accordion */}
          <div className="flex-1 min-w-0">
            <div className="space-y-0">
              {perguntas.map((pergunta, indice) => {
                const pergId = `${idBase}-perg-${indice}`;
                const respId = `${idBase}-resp-${indice}`;

                return (
                  <div
                    key={indice}
                    className={`border-t border-linha ${
                      indice === perguntas.length - 1 ? "border-b" : ""
                    }`}
                  >
                    <div className="py-7">
                      <h3>
                        <button
                          type="button"
                          aria-expanded={abertos[indice]}
                          aria-controls={respId}
                          id={pergId}
                          onClick={() => alternarPergunta(indice)}
                          className="group w-full flex gap-3 lg:gap-4 items-start text-left"
                        >
                          <div
                            className={`flex-shrink-0 size-2.5 mt-1.5 ${
                              abertos[indice]
                                ? "bg-acento transition-[opacity,scale] duration-[var(--dur-marcador)] ease-[var(--curva-marcador)] starting:opacity-0 starting:scale-[var(--escala-marcador-inicial)]"
                                : "hidden"
                            }`}
                            aria-hidden="true"
                          />
                          <div
                            className={`flex-shrink-0 size-2.5 mt-1.5 border border-linha-forte transition-colors duration-[var(--dur-curta)] ease-[var(--curva-movimento)] group-hover:border-acento-texto group-focus-visible:border-acento-texto ${
                              abertos[indice] ? "hidden" : ""
                            }`}
                            aria-hidden="true"
                          />

                          <span
                            className={`t-titulo-m lg:t-titulo-l flex-1 transition-colors duration-[var(--dur-curta)] ease-[var(--curva-movimento)] group-hover:text-tinta group-focus-visible:text-tinta ${
                              abertos[indice] ? "text-tinta" : "text-esmaecida"
                            }`}
                          >
                            {traduzir(pergunta.titulo, idioma)}
                          </span>

                          <div className="flex-shrink-0 mt-1 size-4 text-acento-texto">
                            <svg
                              className="w-full h-full"
                              viewBox="0 0 16 16"
                              fill="none"
                              xmlns="http://www.w3.org/2000/svg"
                              aria-hidden="true"
                            >
                              <rect
                                x="0"
                                y="7.25"
                                width="16"
                                height="1.5"
                                fill="currentColor"
                              />
                              <rect
                                x="7.25"
                                y="0"
                                width="1.5"
                                height="16"
                                fill="currentColor"
                                style={{
                                  transform: `scaleY(${abertos[indice] ? 0 : 1})`,
                                  transformOrigin: "center",
                                  transition: "transform var(--duracao-tom) var(--curva-tom)",
                                }}
                              />
                            </svg>
                          </div>
                        </button>
                      </h3>
                    </div>

                    <div
                      id={respId}
                      role="region"
                      aria-labelledby={pergId}
                      className={
                        abertos[indice]
                          ? "pb-7 transition-[opacity,translate] duration-[var(--dur-media)] ease-[var(--curva-movimento)] starting:opacity-0 starting:translate-y-[var(--deslocamento-revelar)]"
                          : "hidden"
                      }
                    >
                      <p className="t-corpo-m lg:t-corpo-l text-esmaecida">
                        {traduzir(pergunta.resposta, idioma)}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
