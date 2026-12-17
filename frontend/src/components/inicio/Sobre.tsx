import type { CSSProperties } from "react";
import Image from "next/image";
import type { Idioma } from "@/lib/idioma";
import { caminhoPublico, traduzir } from "@/lib/idioma";
import { sobre } from "@/conteudo/inicio/sobre";
import { BlurReveal } from "@/components/ui/blur-reveal";
import { cn } from "@/lib/utils";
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
      className={cn("object-contain", className)}
    />
  );
}

export default function Sobre({ idioma }: SobreProps) {
  const tituloTexto = traduzir(sobre.titulo, idioma);

  return (
    <section
      id="sobre"
      data-tom="claro"
      className="tom-claro bg-fundo text-tinta py-32 px-5 lg:px-16 xl:px-6 min-h-screen"
      aria-labelledby="titulo-sobre"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[320px_minmax(0,1fr)] lg:gap-x-14 xl:grid-cols-[minmax(0,1fr)_47rem] xl:gap-x-10">
        {/* Título (com a foto pequena no mobile) */}
        <div className="flex gap-4 items-start mb-6 lg:mb-10 lg:col-start-2 lg:row-start-1">
          <h2
            id="titulo-sobre"
            data-revelar
            className="t-display-m text-tinta flex-1"
          >
            {tituloTexto}
          </h2>

          <div data-revelar-item="foto" className="flex-shrink-0 mt-2 lg:hidden">
            <Foto idioma={idioma} className="w-[100px] h-auto" />
          </div>
        </div>

        {/* Foto no desktop: de 1024 a 1279 px com 320 px de largura, centralizada na seção;
            a partir de 1280 px a figura (sem a margem transparente de 2px do topo do arquivo)
            ocupa a altura exata do bloco de tópicos, encostada embaixo */}
        <div data-revelar-item="foto" className="relative hidden lg:block lg:col-start-1 lg:row-start-1 lg:row-span-2 lg:self-center xl:row-start-2 xl:row-span-1 xl:self-stretch">
          <Foto
            idioma={idioma}
            className="lg:w-[320px] lg:h-auto xl:absolute xl:right-0 xl:top-[-0.2119%] xl:h-[100.2119%] xl:w-auto xl:max-w-none"
          />
        </div>

        {/* Tópicos: ícone, valor e detalhes em uma linha no desktop */}
        <ul className="space-y-0 lg:col-start-2 lg:row-start-2">
          {sobre.topicos.map((topico, index) => {
            const Icone = iconesSobre[index];

            return (
              <li
                key={index}
                data-revelar-item="traco"
                style={{ "--i": index } as CSSProperties}
                className={cn(
                  "group/linha relative grid grid-cols-[2rem_minmax(0,1fr)] lg:grid-cols-[2.5rem_minmax(0,1fr)_13rem] xl:grid-cols-[2.5rem_minmax(0,1fr)_12rem] items-center gap-x-4 lg:gap-x-6 gap-y-2 py-6 lg:py-10 xl:py-5 border-t border-linha",
                  // Traço de destaque: cresce na entrada (::before) e se estende até a largura da linha no hover (::after)
                  "before:absolute before:-top-px before:left-0 before:h-0.5 before:w-10 before:bg-acento-texto before:origin-left before:[scale:1_1] before:[transition:scale_var(--dur-traco)_var(--curva-traco)_calc(var(--i,0)*var(--atraso-escalonado))] data-[revelar-estado=oculto]:before:[scale:0_1]",
                  "after:absolute after:-top-px after:left-0 after:h-0.5 after:w-full after:bg-acento-texto after:origin-left after:[scale:0_1] after:[transition:scale_var(--dur-marcador)_var(--curva-traco)] motion-safe:hover:after:[scale:1_1]",
                  index === sobre.topicos.length - 1 && "border-b",
                )}
              >
                {Icone && (
                  <Icone
                    className={cn(
                      "size-8 lg:size-10 text-acento-texto",
                      // Entrada: opacity e scale, no mesmo atraso do traço
                      "[opacity:1] [scale:1] [transition:opacity_var(--dur-icone)_var(--curva-traco)_calc(var(--i,0)*var(--atraso-escalonado)),scale_var(--dur-icone)_var(--curva-traco)_calc(var(--i,0)*var(--atraso-escalonado))]",
                      "group-data-[revelar-estado=oculto]/linha:[opacity:0] group-data-[revelar-estado=oculto]/linha:[scale:0.9]",
                    )}
                  />
                )}

                <BlurReveal
                  inView
                  delay={index * 0.08}
                  className="t-valor text-tinta min-w-0 [transition:translate_var(--dur-marcador)_var(--curva-traco)] motion-safe:group-hover/linha:translate-x-1"
                >
                  {traduzir(topico.valor, idioma)}
                </BlurReveal>

                <BlurReveal
                  inView
                  delay={index * 0.08 + 0.15}
                  className="t-corpo-s text-esmaecida min-w-0 col-start-2 lg:col-start-auto [transition:translate_var(--dur-marcador)_var(--curva-traco)] motion-safe:group-hover/linha:translate-x-1"
                >
                  {traduzir(topico.detalhes, idioma)}
                </BlurReveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
