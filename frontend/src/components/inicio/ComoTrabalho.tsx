'use client';

import { useEffect } from 'react';
import type { Idioma } from '@/lib/idioma';
import { traduzir } from '@/lib/idioma';
import { comoTrabalho } from '@/conteudo/inicio/como-trabalho';
import IlustracaoEtapa from '@/components/diagramas/IlustracoesEtapas';
import { useEtapaEmFoco } from './useEtapaEmFoco';

interface ComoTrabalhoProps {
  idioma: Idioma;
}

const QUANTIDADE_ETAPAS = 4;

export default function ComoTrabalho({ idioma }: ComoTrabalhoProps) {
  const { secaoRef, emFoco, animado } = useEtapaEmFoco(QUANTIDADE_ETAPAS);
  const titulo = traduzir(comoTrabalho.titulo, idioma);

  // Define o atributo data-animado após montar (cliente)
  useEffect(() => {
    const secao = secaoRef.current;
    if (!secao) return;

    if (animado) {
      secao.setAttribute('data-animado', 'sim');
    } else {
      secao.removeAttribute('data-animado');
    }
  }, [animado, secaoRef]);

  return (
    <section
      ref={secaoRef}
      id="como-trabalho"
      data-tom="claro"
      className={`tom-claro bg-fundo text-tinta px-5 lg:px-16 ${
        animado ? 'h-[400svh]' : 'py-32 min-h-screen'
      }`}
      aria-labelledby="titulo-como-trabalho"
      style={{ '--trilho': '1' } as React.CSSProperties & { '--trilho': string }}
    >
      {/* Layout sticky quando animado */}
      <div
        className={
          animado
            ? 'sticky top-[72px] lg:top-20 overflow-visible h-[calc(100svh-72px)] lg:h-[calc(100svh-80px)]'
            : 'max-w-6xl mx-auto py-32'
        }
      >
        {/* Único DOM com layout responsivo */}
        <div className={animado ? 'flex flex-col lg:flex-row lg:gap-32 h-full' : 'flex-col lg:flex-row lg:gap-32'}>
          {/* Lista de etapas */}
          <div className={animado ? 'w-full lg:w-[min(720px,calc(54%_-_6rem))] lg:flex-shrink-0' : 'w-full max-w-2xl lg:max-w-none lg:w-[720px]'}>
            <h2
              id="titulo-como-trabalho"
              data-revelar
              className="t-display-m mb-4 lg:mb-10 text-tinta"
            >
              {titulo}
            </h2>

            <ol className="space-y-0">
              {comoTrabalho.etapas.map((etapa, index) => {
                const isFocused = emFoco === index;

                return (
                  <li
                    key={index}
                    className={`border-t border-linha ${animado ? 'lg:py-9 py-3' : 'py-6 lg:py-9'} relative ${
                      index === comoTrabalho.etapas.length - 1
                        ? 'border-b'
                        : ''
                    }`}
                    aria-current={isFocused ? 'step' : undefined}
                    data-foco={isFocused ? 'sim' : undefined}
                  >
                    {/* Trilho container */}
                    <div className={`absolute left-[4.5px] flex flex-col items-center pointer-events-none ${animado ? 'lg:top-[36px] top-[12px]' : 'top-[24px] lg:top-[36px]'}`}>
                      {/* Marcador */}
                      <div
                        className={`relative w-[10px] h-[10px] flex-shrink-0 ${
                          isFocused
                            ? 'bg-tinta'
                            : 'bg-fundo border border-esmaecida'
                        }`}
                        style={{
                          transition: animado
                            ? 'background-color var(--duracao-tom) var(--curva-tom), border-color var(--duracao-tom) var(--curva-tom)'
                            : 'none',
                        }}
                      />

                      {/* Trilho - fio de 1px */}
                      <div className={`absolute left-[4px] top-[10px] w-px bg-linha-forte ${animado ? 'lg:h-[62px] h-[36px]' : 'h-[36px] lg:h-[62px]'}`} />

                      {/* Trilho preenchido - 2px com scaleY */}
                      <div
                        className={`absolute left-[3px] top-[10px] w-[2px] bg-tinta origin-top ${animado ? 'lg:h-[62px] h-[36px]' : 'h-[36px] lg:h-[62px]'}`}
                        style={{
                          transform: 'scaleY(var(--trilho))',
                          transition: animado
                            ? 'background-color var(--duracao-tom) var(--curva-tom)'
                            : 'none',
                        }}
                      />
                    </div>

                    {/* Conteúdo */}
                    <div className="flex gap-3 lg:gap-4 items-start pl-6">
                      {/* Número */}
                      <span
                        className={`rotulo flex-shrink-0 ${
                          isFocused ? 'text-tinta' : 'text-esmaecida'
                        }`}
                        style={{
                          transition: animado
                            ? 'color var(--duracao-tom) var(--curva-tom)'
                            : 'none',
                        }}
                      >
                        {etapa.numero}
                      </span>

                      {/* Título */}
                      <p
                        className={`flex-1 ${animado ? 'lg:t-display-m t-titulo-m' : 't-titulo-m lg:t-display-m'} ${
                          isFocused ? 'text-tinta' : 'text-esmaecida'
                        }`}
                        style={{
                          transition: animado
                            ? 'color var(--duracao-tom) var(--curva-tom)'
                            : 'none',
                        }}
                      >
                        {traduzir(etapa.titulo, idioma)}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>

          {/* Ilustrações */}
          <div className={animado ? 'relative shrink-0 w-full h-[330px] lg:h-full lg:absolute lg:right-16 lg:top-0 lg:w-[min(560px,46%)] pointer-events-none' : 'w-full mt-8 space-y-8 max-w-2xl'}>
            {comoTrabalho.etapas.map((etapa, index) => {
              const isFocused = emFoco === index;

              return (
                <div
                  key={index}
                  style={
                    animado
                      ? {
                          opacity: isFocused ? 1 : 0,
                          pointerEvents: !isFocused ? 'none' : 'auto',
                          transition: `opacity var(--duracao-tom) var(--curva-tom)`,
                          position: 'absolute',
                          inset: 0,
                        }
                      : {}
                  }
                >
                  <IlustracaoEtapa
                    etapa={(index + 1) as 1 | 2 | 3 | 4}
                    idioma={idioma}
                    className={animado ? 'w-auto h-full max-w-[320px] lg:max-w-[560px] lg:h-auto' : 'w-[320px] h-auto'}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
