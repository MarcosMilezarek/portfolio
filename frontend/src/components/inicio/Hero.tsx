"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import type { Idioma } from "@/lib/idioma";
import { traduzir, caminhoPublico } from "@/lib/idioma";
import { Botao } from "@/components/comum/Botao";
import { aguardarCarregamento, paralaxeHorizontal, usePodeAnimar } from "@/lib/movimento";
import { motion } from "motion/react";
import Aurora from "@/components/ui/aurora";
import { SlideUpText, type SlideUpTextRef } from "@/components/ui/slide-up-text";
import { TiltCard } from "@/components/ui/tilt-card";
import { Marquee } from "@/components/ui/marquee";
import { hero } from "@/conteudo/inicio/hero";
import { logosTecnologias } from "./LogosTecnologias";

interface HeroProps {
  idioma: Idioma;
}

interface EntradaProps {
  ativo: boolean;
  atraso: number;
  deslocamento?: number;
  duracao?: number;
  className?: string;
  children: ReactNode;
}

// Entrada em fade (com subida opcional) depois da frase. O estado escondido já vem no
// HTML do servidor; com movimento reduzido o CSS mostra o conteúdo parado e sem JS
// o noscript do Hero faz o mesmo (classe entrada-hero).
function Entrada({
  ativo,
  atraso,
  deslocamento = 24,
  duracao = 0.4,
  className,
  children,
}: EntradaProps) {
  return (
    <motion.div
      className={`entrada-hero motion-reduce:opacity-100! motion-reduce:transform-none!${className ? ` ${className}` : ""}`}
      initial={{ opacity: 0, y: deslocamento }}
      animate={ativo ? { opacity: 1, y: 0 } : undefined}
      // Mesma curva do token --curva-movimento (a lib não lê variável CSS).
      transition={{ duration: duracao, ease: [0.16, 1, 0.3, 1], delay: atraso }}
    >
      {children}
    </motion.div>
  );
}

export default function Hero({ idioma }: HeroProps) {
  const secaoRef = useRef<HTMLElement>(null);
  const retratoRef = useRef<HTMLDivElement>(null);
  const fraseRef = useRef<SlideUpTextRef>(null);
  const podeAnimar = usePodeAnimar();
  const [fraseCompleta, setFraseCompleta] = useState(false);

  useEffect(() => {
    if (!secaoRef.current || !retratoRef.current) return;
    return paralaxeHorizontal(retratoRef.current, secaoRef.current, 1);
  }, []);

  // A frase sobe só depois do fim do carregamento.
  useEffect(() => {
    if (!podeAnimar) return;
    let ativo = true;
    aguardarCarregamento().then(() => {
      if (ativo) fraseRef.current?.startAnimation();
    });
    return () => {
      ativo = false;
    };
  }, [podeAnimar]);

  const frase = traduzir(hero.frase, idioma);
  const cargoLocal = traduzir(hero.cargoLocal, idioma);
  const botaoEntrar = traduzir(hero.botoes.entrarEmContato, idioma);
  const botaoVer = traduzir(hero.botoes.verProjetos, idioma);
  const alt = traduzir(hero.imagem.alt, idioma);
  const rotuloTecnologias = traduzir(hero.rotuloTecnologias, idioma);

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
      {/* Fundo animado: luzes da Aurora atrás do retrato e do texto */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <Aurora className="h-full w-full" />
      </div>

      {/* Sem JS não há hidratação: tudo no estado final */}
      <noscript>
        <style>{".entrada-hero,.slide-up-char{opacity:1!important;transform:none!important}"}</style>
      </noscript>

      {/* Desktop portrait - positioned at right edge of viewport */}
      <div data-retrato className="hidden lg:block absolute z-[6] right-0 top-0 bottom-0 w-auto h-full overflow-hidden">
        <div ref={retratoRef} className="h-full flex items-end">
          <TiltCard
            tiltLimit={6}
            scale={1.03}
            perspective={1200}
            effect="evade"
            spotlight
            origem="100% 100%"
            mascara={caminhoPublico(hero.imagem.arquivo)}
            className="h-full"
          >
            <Image
              src={caminhoPublico(hero.imagem.arquivo)}
              alt={alt}
              width={hero.imagem.largura}
              height={hero.imagem.altura}
              priority
              className="w-auto h-full object-cover"
            />
          </TiltCard>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col justify-center px-5 md:px-16 xl:pl-[calc(4rem+5vw)] py-20 relative z-10 pointer-events-none">
        <div className="relative flex flex-col gap-8 max-w-2xl pointer-events-auto">
          {/* Escurece o degradê sob o texto para manter o contraste, com borda suave */}
          <div
            aria-hidden="true"
            className="absolute -inset-x-4 -inset-y-8 md:-inset-x-6 -z-10 bg-fundo/85 shadow-[0_0_56px_40px_color-mix(in_srgb,var(--cor-fundo)_85%,transparent)]"
          />
          <h1 id="titulo-inicio" className="t-hero">
            <SlideUpText
              ref={fraseRef}
              split="words"
              autoStart={false}
              onComplete={() => setFraseCompleta(true)}
              wordClass="py-[0.12em] -my-[0.12em]"
              charClass="py-[0.12em] -my-[0.12em]"
            >
              {frase}
            </SlideUpText>
          </h1>

          <Entrada ativo={fraseCompleta} atraso={0}>
            <p className="t-corpo-l text-esmaecida">
              {cargoLocal}
            </p>
          </Entrada>

          <div className="flex gap-4 flex-wrap">
            <Entrada ativo={fraseCompleta} atraso={0.08}>
              <Botao
                variante="principal"
                href={`#contato`}
              >
                {botaoEntrar}
              </Botao>
            </Entrada>
            <Entrada ativo={fraseCompleta} atraso={0.16}>
              <Botao
                variante="secundario"
                href={`#projetos`}
              >
                {botaoVer}
              </Botao>
            </Entrada>
          </div>
        </div>

        {/* Mobile portrait */}
        <div className="lg:hidden mt-12 pointer-events-auto">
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
      <Entrada
        ativo={fraseCompleta}
        atraso={0.36}
        deslocamento={0}
        duracao={0.5}
        className="border-t border-linha py-4 md:py-6 mt-auto relative z-[5] bg-fundo/85 has-[:focus-visible]:outline-2 has-[:focus-visible]:-outline-offset-2 has-[:focus-visible]:outline-tinta"
      >
        <Marquee
          duration={40}
          direction="left"
          fade
          fadeAmount={10}
          pauseOnHover
          rotuloLista={rotuloTecnologias}
          role="group"
          aria-label={rotuloTecnologias}
          tabIndex={0}
          className="text-esmaecida"
        >
          {hero.tecnologias.map(({ nome, logo }) => {
            const Logo = logo ? logosTecnologias[logo] : null;
            return (
              <li key={nome} title={nome} className="flex items-center pr-12">
                {Logo ? (
                  <>
                    <Logo className="h-6 md:h-7 w-auto" />
                    <span className="sr-only">{nome}</span>
                  </>
                ) : (
                  <span className="t-titulo-m">{nome}</span>
                )}
              </li>
            );
          })}
        </Marquee>
      </Entrada>
    </section>
  );
}
