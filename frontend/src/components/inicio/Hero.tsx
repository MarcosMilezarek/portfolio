"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import type { Idioma } from "@/lib/idioma";
import { traduzir, caminhoPublico } from "@/lib/idioma";
import { Botao } from "@/components/comum/Botao";
import { paralaxeHorizontal } from "@/lib/movimento";
import { hero } from "@/conteudo/inicio/hero";

interface HeroProps {
  idioma: Idioma;
}

export default function Hero({ idioma }: HeroProps) {
  const secaoRef = useRef<HTMLElement>(null);
  const retratoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!secaoRef.current || !retratoRef.current) return;
    return paralaxeHorizontal(retratoRef.current, secaoRef.current);
  }, []);

  const frase = traduzir(hero.frase, idioma);
  const cargoLocal = traduzir(hero.cargoLocal, idioma);
  const botaoEntrar = traduzir(hero.botoes.entrarEmContato, idioma);
  const botaoVer = traduzir(hero.botoes.verProjetos, idioma);
  const alt = traduzir(hero.imagem.alt, idioma);

  // Calcular altura mantendo a proporção do arquivo: 974 × 1400
  const larguraMobile = 184;
  const alturaMobile = Math.round(
    (larguraMobile * hero.imagem.altura) / hero.imagem.largura
  );

  return (
    <section
      ref={secaoRef}
      id="inicio"
      data-tom="escuro"
      className="tom-escuro bg-fundo text-tinta relative min-h-screen flex flex-col"
      aria-labelledby="titulo-inicio"
    >
      {/* Desktop portrait - positioned at right edge of viewport */}
      <div data-retrato className="hidden lg:block absolute right-0 xl:right-[4vw] top-0 bottom-0 w-auto h-full overflow-hidden">
        <div ref={retratoRef} className="h-full flex items-end">
          <Image
            src={caminhoPublico(hero.imagem.arquivo)}
            alt={alt}
            width={hero.imagem.largura}
            height={hero.imagem.altura}
            priority
            className="w-auto h-full object-cover"
          />
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col justify-center px-5 md:px-16 xl:pl-[calc(4rem+5vw)] py-20 relative z-10">
        <div className="flex flex-col gap-8 max-w-2xl">
          <h1
            id="titulo-inicio"
            data-revelar="carregamento"
            className="t-hero"
          >
            {frase}
          </h1>

          <p className="t-corpo-l text-esmaecida">
            {cargoLocal}
          </p>

          <div className="flex gap-4 flex-wrap">
            <Botao
              variante="principal"
              href={`#contato`}
            >
              {botaoEntrar}
            </Botao>
            <Botao
              variante="secundario"
              href={`#projetos`}
            >
              {botaoVer}
            </Botao>
          </div>
        </div>

        {/* Mobile portrait */}
        <div className="lg:hidden mt-12">
          <Image
            src={caminhoPublico(hero.imagem.arquivo)}
            alt={alt}
            width={larguraMobile}
            height={alturaMobile}
            priority
            className="w-auto h-auto"
          />
        </div>
      </div>

      {/* Stack band at bottom */}
      <div className="border-t border-linha px-5 md:px-16 py-4 md:py-6 mt-auto">
        <p className="rotulo text-esmaecida">
          {hero.stack}
        </p>
      </div>
    </section>
  );
}
