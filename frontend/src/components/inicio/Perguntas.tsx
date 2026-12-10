"use client";

import { useState } from "react";
import type { Idioma } from "@/lib/idioma";
import { traduzir } from "@/lib/idioma";
import { perguntas } from "@/conteudo/inicio/perguntas";

interface PerguntasProps {
  idioma: Idioma;
}

export default function Perguntas({ idioma }: PerguntasProps) {
  const titulo = idioma === "pt" ? "Perguntas" : "Questions";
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
      aria-labelledby="titulo-perguntas"
    >
      <div className="max-w-6xl mx-auto">
        {/* Desktop layout: title left, accordion right */}
        <div className="hidden lg:flex gap-24">
          {/* Title - left */}
          <div className="flex-shrink-0 w-96">
            <h2
              id="titulo-perguntas"
              data-revelar
              className="t-display-m text-tinta whitespace-nowrap"
            >
              {titulo}
            </h2>
          </div>

          {/* Accordion - right */}
          <div className="flex-1 min-w-0">
            <div className="space-y-0">
              {perguntas.map((pergunta, indice) => (
                <div
                  key={indice}
                  className={`border-t border-linha ${
                    indice === perguntas.length - 1 ? "border-b" : ""
                  }`}
                >
                  {/* Item */}
                  <div className="py-7">
                    <h3>
                      <button
                        type="button"
                        aria-expanded={abertos[indice]}
                        aria-controls={`resp-${indice}`}
                        id={`perg-${indice}`}
                        onClick={() => alternarPergunta(indice)}
                        className="w-full flex gap-4 items-start text-left"
                      >
                        {/* Marker */}
                        <div
                          className={`flex-shrink-0 size-2.5 mt-1.5 ${
                            abertos[indice] ? "bg-acento" : "hidden"
                          }`}
                          aria-hidden="true"
                        />
                        <div
                          className={`flex-shrink-0 size-2.5 mt-1.5 ${
                            abertos[indice] ? "hidden" : ""
                          }`}
                          aria-hidden="true"
                        />

                        {/* Text */}
                        <span className="t-titulo-l text-tinta flex-1">
                          {traduzir(pergunta.titulo, idioma)}
                        </span>

                        {/* Icon */}
                        <div className="flex-shrink-0 mt-1 size-4">
                          <svg
                            className="w-full h-full"
                            viewBox="0 0 16 16"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            aria-hidden="true"
                          >
                            {/* Horizontal bar */}
                            <rect
                              x="0"
                              y="7.25"
                              width="16"
                              height="1.5"
                              fill="currentColor"
                            />
                            {/* Vertical bar */}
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

                  {/* Response - accordion grid */}
                  <div
                    id={`resp-${indice}`}
                    role="region"
                    aria-labelledby={`perg-${indice}`}
                    className="grid transition-all duration-[var(--duracao-tom)]"
                    style={{
                      gridTemplateRows: abertos[indice] ? "1fr" : "0fr",
                    }}
                  >
                    <div
                      className="overflow-hidden pb-7"
                      inert={!abertos[indice]}
                      style={{
                        visibility: abertos[indice] ? "visible" : "hidden",
                      }}
                    >
                      <p className="t-corpo-l text-esmaecida">
                        {traduzir(pergunta.resposta, idioma)}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile layout: stacked */}
        <div className="lg:hidden">
          <h2
            id="titulo-perguntas"
            data-revelar
            className="t-titulo-l text-tinta mb-8"
          >
            {titulo}
          </h2>

          <div className="space-y-0">
            {perguntas.map((pergunta, indice) => (
              <div
                key={indice}
                className={`border-t border-linha ${
                  indice === perguntas.length - 1 ? "border-b" : ""
                }`}
              >
                {/* Item */}
                <div className="py-7">
                  <h3>
                    <button
                      type="button"
                      aria-expanded={abertos[indice]}
                      aria-controls={`resp-${indice}`}
                      id={`perg-${indice}`}
                      onClick={() => alternarPergunta(indice)}
                      className="w-full flex gap-3 items-start text-left"
                    >
                      {/* Marker */}
                      <div
                        className={`flex-shrink-0 size-2.5 mt-1.5 ${
                          abertos[indice] ? "bg-acento" : "hidden"
                        }`}
                        aria-hidden="true"
                      />
                      <div
                        className={`flex-shrink-0 size-2.5 mt-1.5 ${
                          abertos[indice] ? "hidden" : ""
                        }`}
                        aria-hidden="true"
                      />

                      {/* Text */}
                      <span className="t-titulo-m text-tinta flex-1">
                        {traduzir(pergunta.titulo, idioma)}
                      </span>

                      {/* Icon */}
                      <div className="flex-shrink-0 mt-1 size-4">
                        <svg
                          className="w-full h-full"
                          viewBox="0 0 16 16"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                          aria-hidden="true"
                        >
                          {/* Horizontal bar */}
                          <rect
                            x="0"
                            y="7.25"
                            width="16"
                            height="1.5"
                            fill="currentColor"
                          />
                          {/* Vertical bar */}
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

                {/* Response - accordion grid */}
                <div
                  id={`resp-${indice}`}
                  role="region"
                  aria-labelledby={`perg-${indice}`}
                  className="grid transition-all duration-[var(--duracao-tom)]"
                  style={{
                    gridTemplateRows: abertos[indice] ? "1fr" : "0fr",
                  }}
                >
                  <div
                    className="overflow-hidden pb-7"
                    inert={!abertos[indice]}
                    style={{
                      visibility: abertos[indice] ? "visible" : "hidden",
                    }}
                  >
                    <p className="t-corpo-m text-esmaecida">
                      {traduzir(pergunta.resposta, idioma)}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
