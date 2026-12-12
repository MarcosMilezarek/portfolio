import type { CSSProperties } from "react";
import type { Idioma } from "@/lib/idioma";
import { traduzir } from "@/lib/idioma";
import { secao, trajetoria } from "@/conteudo/inicio/trajetoria";

interface TrajetoriaProps {
  idioma: Idioma;
}

export default function Trajetoria({ idioma }: TrajetoriaProps) {

  return (
    <section
      id="trajetoria"
      data-tom="claro"
      className="tom-claro bg-fundo text-tinta py-32 px-5 lg:px-16 min-h-screen"
      aria-labelledby="titulo-trajetoria"
    >
      <div className="max-w-6xl mx-auto">
        {/* Título */}
        <h2
          id="titulo-trajetoria"
          data-revelar
          className="t-display-m mb-16 text-tinta"
        >
          {traduzir(secao.titulo, idioma)}
        </h2>

        {/* Grupos */}
        <div className="space-y-20">
          {trajetoria.grupos.map((grupo, grupoIndex) => (
            <div
              key={grupoIndex}
              className="relative pl-14 md:pl-20"
            >
              {/* Fio vertical por grupo */}
              <div
                className="absolute left-[22px] md:left-[33px] top-8 bottom-0 w-px bg-linha-forte"
                aria-hidden="true"
              />

              {/* Título do grupo */}
              <h3 className="t-titulo-l text-tinta mb-10">
                {traduzir(grupo.titulo, idioma)}
              </h3>

              {/* Entradas */}
              <ol className="space-y-0">
                {grupo.entradas.map((entrada, entradaIndex) => (
                  <li
                    key={entradaIndex}
                    data-revelar-item
                    style={{ "--i": entradaIndex } as CSSProperties}
                    className={`flex gap-4 md:gap-6 items-start py-6 md:py-8 ${
                      entradaIndex < grupo.entradas.length - 1
                        ? "border-b border-linha"
                        : ""
                    }`}
                  >
                    {/* Marcador */}
                    <div
                      className="flex-shrink-0 mt-1 md:mt-2"
                      aria-hidden="true"
                    >
                      {entrada.ativa ? (
                        // Cheio
                        <div className="w-2.5 h-2.5 md:w-[10px] md:h-[10px] bg-acento-texto rounded-sm" />
                      ) : (
                        // Vazado
                        <div className="w-2.5 h-2.5 md:w-[10px] md:h-[10px] border border-acento-texto rounded-sm" />
                      )}
                    </div>

                    {/* Conteúdo */}
                    <div className="flex-1 min-w-0">
                      {/* Período */}
                      <p className="text-sm font-mono text-acento-texto uppercase tracking-[0.56px] mb-2">
                        {traduzir(entrada.periodo, idioma)}
                      </p>

                      {/* Cargo/Curso */}
                      <p className="t-titulo-l text-tinta mb-1">
                        {traduzir(entrada.cargo, idioma)}
                      </p>

                      {/* Instituição */}
                      <p className="t-corpo-m text-esmaecida">
                        {traduzir(entrada.instituicao, idioma)}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
