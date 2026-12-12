import type { CSSProperties } from "react";
import Image from "next/image";
import type { Idioma } from "@/lib/idioma";
import { caminhoPublico, traduzir } from "@/lib/idioma";
import { sobre } from "@/conteudo/inicio/sobre";
import { iconesSobre } from "./IconesSobre";

interface SobreProps {
  idioma: Idioma;
}

function Foto({ idioma, className }: SobreProps & { className: string }) {
  return (
    <Image
      src={caminhoPublico(sobre.foto.arquivo)}
      alt={traduzir(sobre.foto.alt, idioma)}
      width={sobre.foto.largura}
      height={sobre.foto.altura}
      data-revelar-item="opacidade"
      className={`object-cover ${className}`}
    />
  );
}

export default function Sobre({ idioma }: SobreProps) {
  const tituloTexto = traduzir(sobre.titulo, idioma);

  return (
    <section
      id="sobre"
      data-tom="claro"
      className="tom-claro bg-fundo text-tinta py-32 px-5 lg:px-16 min-h-screen"
      aria-labelledby="titulo-sobre"
    >
      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-6 lg:gap-14 items-start lg:items-center">
        {/* Foto: desktop left, mobile top-right next to title */}
        <div className="flex-shrink-0 lg:order-1 hidden lg:block">
          <Foto idioma={idioma} className="w-[320px] h-[400px]" />
        </div>

        {/* Conteúdo: desktop right, mobile all */}
        <div className="flex-1 min-w-0 lg:order-2">
          {/* Header with title and small photo on mobile */}
          <div className="flex gap-4 items-start mb-6 lg:mb-10">
            <h2
              id="titulo-sobre"
              data-revelar
              className="t-display-m text-tinta flex-1"
            >
              {tituloTexto}
            </h2>

            <div className="flex-shrink-0 mt-2 lg:hidden">
              <Foto idioma={idioma} className="w-[100px] h-[140px]" />
            </div>
          </div>

          {/* Tópicos: ícone, título e descrição em uma linha no desktop */}
          <ul className="space-y-0">
            {sobre.topicos.map((topico, index) => {
              const Icone = iconesSobre[index];

              return (
                <li
                  key={index}
                  data-revelar-item
                  style={{ "--i": index } as CSSProperties}
                  className={`relative grid grid-cols-[2rem_minmax(0,1fr)] lg:grid-cols-[2.5rem_minmax(0,1fr)_13rem] items-center gap-x-4 lg:gap-x-6 gap-y-2 py-6 lg:py-10 border-t border-linha before:absolute before:-top-px before:left-0 before:h-0.5 before:w-10 before:bg-acento-texto before:origin-left before:[scale:1_1] before:[transition:scale_var(--dur-traco)_var(--curva-traco)_calc(var(--i,0)*var(--atraso-escalonado))] data-[revelar-estado=oculto]:before:[scale:0_1] ${
                    index === sobre.topicos.length - 1 ? "border-b" : ""
                  }`}
                >
                  {Icone && (
                    <Icone className="size-8 lg:size-10 text-acento-texto" />
                  )}

                  <p className="t-valor text-tinta min-w-0">
                    {traduzir(topico.valor, idioma)}
                  </p>

                  <p className="t-corpo-s text-esmaecida min-w-0 col-start-2 lg:col-start-auto">
                    {traduzir(topico.detalhes, idioma)}
                  </p>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
