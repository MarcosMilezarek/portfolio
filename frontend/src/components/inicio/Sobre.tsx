import type { CSSProperties } from "react";
import Image from "next/image";
import type { Idioma } from "@/lib/idioma";
import { caminhoPublico, traduzir } from "@/lib/idioma";
import { sobre } from "@/conteudo/inicio/sobre";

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
      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-6 lg:gap-20 items-start">
        {/* Foto: desktop left, mobile top-right next to title */}
        <div className="flex-shrink-0 lg:order-1 hidden lg:block">
          <Foto idioma={idioma} className="w-[360px] h-[480px]" />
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

          {/* Tópicos com colunas fluidas */}
          <ul className="space-y-0">
            {sobre.topicos.map((topico, index) => (
              <li
                key={index}
                data-revelar-item
                style={{ "--i": index } as CSSProperties}
                className={`flex flex-col lg:flex-row gap-2 lg:gap-8 py-6 lg:py-7 border-t border-linha ${
                  index === sobre.topicos.length - 1 ? "border-b" : ""
                }`}
              >
                {/* Valor - largura fluida no desktop com quebra de linha */}
                <div className="flex-1 min-w-0 lg:flex-none lg:w-[40%] lg:max-w-xs">
                  <p className="t-valor text-tinta">
                    {traduzir(topico.valor, idioma)}
                  </p>
                </div>

                {/* Detalhes - cresce para preencher */}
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
    </section>
  );
}
