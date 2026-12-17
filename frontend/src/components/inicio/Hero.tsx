"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import type { Idioma } from "@/lib/idioma";
import { traduzir } from "@/lib/idioma";
import { Botao } from "@/components/comum/Botao";
import { aguardarCarregamento, usePodeAnimar } from "@/lib/movimento";
import { motion } from "motion/react";
import Aurora from "@/components/ui/aurora";
import { SlideUpText, type SlideUpTextRef } from "@/components/ui/slide-up-text";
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
  const fraseRef = useRef<SlideUpTextRef>(null);
  const podeAnimar = usePodeAnimar();
  const [fraseCompleta, setFraseCompleta] = useState(false);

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
  const rotuloTecnologias = traduzir(hero.rotuloTecnologias, idioma);

  return (
    <section
      ref={secaoRef}
      id="inicio"
      data-tom="escuro"
      className="tom-escuro bg-fundo text-tinta relative min-h-screen flex flex-col"
      aria-labelledby="titulo-inicio"
    >
      {/* Fundo animado: luzes da Aurora atrás do texto */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <Aurora
          className="h-full w-full"
          intensity={0.2}
          colors={["var(--cor-linha-forte)", "var(--cor-acento)", "var(--cor-tinta)"]}
        />
      </div>

      {/* Sem JS não há hidratação: tudo no estado final */}
      <noscript>
        <style>{".entrada-hero,.slide-up-char{opacity:1!important;transform:none!important}"}</style>
      </noscript>

      {/* Main content */}
      <div className="flex-1 flex flex-col justify-center items-center px-5 md:px-16 py-20 relative z-10 pointer-events-none">
        <div className="relative flex flex-col gap-8 max-w-3xl text-center items-center pointer-events-auto">
          <h1 id="titulo-inicio" className="t-hero">
            <SlideUpText
              ref={fraseRef}
              split="words"
              className="justify-center"
              autoStart={false}
              onComplete={() => setFraseCompleta(true)}
              wordClass="py-[0.12em] -my-[0.12em]"
              charClass="py-[0.12em] -my-[0.12em]"
            >
              {frase}
            </SlideUpText>
          </h1>

          <Entrada ativo={fraseCompleta} atraso={0}>
            <p className="t-corpo-l text-tinta">
              {cargoLocal}
            </p>
          </Entrada>

          <div className="flex gap-4 flex-wrap justify-center">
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
