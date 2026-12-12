import type { CSSProperties } from "react";
import type { Idioma } from "@/lib/idioma";
import { traduzir } from "@/lib/idioma";
import { secao, oQueVem } from "@/conteudo/inicio/o-que-vem";

interface OQueVemProps {
  idioma: Idioma;
}

export default function OQueVem({ idioma }: OQueVemProps) {

  return (
    <section
      id="o-que-vem"
      data-tom="escuro"
      className="tom-escuro bg-fundo text-tinta py-32 px-5 lg:px-16 min-h-screen"
      aria-labelledby="titulo-o-que-vem"
    >
      <div className="max-w-6xl mx-auto">
        {/* Título */}
        <h2
          id="titulo-o-que-vem"
          data-revelar
          className="t-display-m mb-16 text-tinta"
        >
          {traduzir(secao.titulo, idioma)}
        </h2>

        {/* Grade de itens */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {oQueVem.itens.map((item, index) => (
            <div
              key={index}
              data-revelar-item
              style={{ "--i": index } as CSSProperties}
              className="relative border-t border-linha pt-7 flex flex-col gap-4 before:absolute before:-top-px before:left-0 before:h-0.5 before:w-10 before:bg-acento-texto"
            >
              {/* Rótulo */}
              <p className="rotulo text-acento-texto">
                {traduzir(item.rotulo, idioma)}
              </p>

              {/* Frase */}
              <p className="t-corpo-l text-tinta">
                {traduzir(item.frase, idioma)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
