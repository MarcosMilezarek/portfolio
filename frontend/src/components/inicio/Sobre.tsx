import type { Idioma } from "@/lib/idioma";
import { traduzir } from "@/lib/idioma";
import { sobre } from "@/conteudo/inicio/sobre";
import { EspacoReservado } from "@/components/comum/EspacoReservado";

interface SobreProps {
  idioma: Idioma;
}

export default function Sobre({ idioma }: SobreProps) {
  const titulo = idioma === "pt" ? "Sobre" : "About";

  return (
    <section
      id="sobre"
      data-tom="claro"
      className="tom-claro bg-fundo text-tinta py-32 px-5 lg:px-16 min-h-screen"
      aria-labelledby="titulo-sobre"
    >
      {/* Desktop layout: photo left, list right */}
      <div className="max-w-6xl mx-auto hidden lg:flex gap-20 items-start">
        {/* Foto */}
        <div className="flex-shrink-0">
          <EspacoReservado
            rotulo={traduzir(sobre.foto.rotulo, idioma)}
            detalhe={traduzir(sobre.foto.detalhe, idioma)}
            className="w-[360px] h-[480px]"
          />
        </div>

        {/* Conteúdo */}
        <div className="flex-1 min-w-0">
          <h2
            id="titulo-sobre"
            data-revelar
            className="t-display-m mb-10 text-tinta"
          >
            {titulo}
          </h2>

          <ul className="space-y-0">
            {sobre.topicos.map((topico, index) => (
              <li
                key={index}
                className={`flex gap-8 items-start py-7 border-t border-linha ${
                  index === sobre.topicos.length - 1 ? "border-b" : ""
                }`}
              >
                {/* Valor */}
                <div className="w-[560px] flex-shrink-0">
                  <p className="t-valor text-tinta">
                    {traduzir(topico.valor, idioma)}
                  </p>
                </div>

                {/* Detalhes */}
                <div className="flex-1 min-w-0">
                  <p className="t-corpo-s text-esmaecida">
                    {traduzir(topico.detalhes, idioma)}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Mobile layout: photo beside title, content below */}
      <div className="lg:hidden max-w-2xl mx-auto">
        {/* Header with photo beside title */}
        <div className="flex gap-4 items-start mb-6">
          <h2
            id="titulo-sobre"
            data-revelar
            className="t-display-m text-tinta flex-1"
          >
            {titulo}
          </h2>

          <div className="flex-shrink-0 mt-2">
            <EspacoReservado
              rotulo={traduzir(sobre.foto.rotulo, idioma)}
              detalhe={traduzir(sobre.foto.detalhe, idioma)}
              className="w-[100px] h-[140px]"
            />
          </div>
        </div>

        {/* Topics */}
        <ul className="space-y-0">
          {sobre.topicos.map((topico, index) => (
            <li
              key={index}
              className={`flex flex-col gap-2 py-6 border-t border-linha ${
                index === sobre.topicos.length - 1 ? "border-b" : ""
              }`}
            >
              {/* Valor */}
              <p className="t-valor text-tinta">
                {traduzir(topico.valor, idioma)}
              </p>

              {/* Detalhes */}
              <p className="t-corpo-s text-esmaecida">
                {traduzir(topico.detalhes, idioma)}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
