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
            ? 'sticky top-0 h-screen overflow-visible'
            : 'max-w-6xl mx-auto py-32'
        }
      >
        {/* Desktop: flex layout */}
        <div className="hidden lg:flex gap-32 items-start h-full">
          {/* Lista de etapas */}
          <div className="w-[720px] flex-shrink-0">
            <h2
              id="titulo-como-trabalho"
              data-revelar
              className="t-display-m mb-10 text-tinta"
            >
              {titulo}
            </h2>

            <ol className="space-y-0">
              {comoTrabalho.etapas.map((etapa, index) => {
                const isFocused = emFoco === index;

                return (
                  <li
                    key={index}
                    className={`border-t border-linha py-9 relative ${
                      index === comoTrabalho.etapas.length - 1
                        ? 'border-b'
                        : ''
                    }`}
                    aria-current={isFocused ? 'step' : undefined}
                    data-foco={isFocused ? 'sim' : undefined}
                  >
                    {/* Trilho container */}
                    <div className="absolute left-[4.5px] top-[36px] flex flex-col items-center pointer-events-none">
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
                      <div className="absolute left-[4px] top-[10px] w-px h-[62px] bg-linha-forte" />

                      {/* Trilho preenchido - 2px com scaleY */}
                      <div
                        className="absolute left-[3px] top-[10px] w-[2px] h-[62px] bg-tinta origin-top"
                        style={{
                          transform: 'scaleY(var(--trilho))',
                          transition: animado
                            ? 'background-color var(--duracao-tom) var(--curva-tom)'
                            : 'none',
                        }}
                      />
                    </div>

                    {/* Conteúdo */}
                    <div className="flex gap-4 items-start pl-6">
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
                        className={`t-display-m flex-1 ${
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

          {/* Ilustrações - desktop: sobrepostas à direita */}
          <div className="absolute right-16 top-0 w-[560px] h-screen pointer-events-none">
            {comoTrabalho.etapas.map((etapa, index) => {
              const isFocused = emFoco === index;

              return (
                <div
                  key={index}
                  style={{
                    opacity: animado ? (isFocused ? 1 : 0) : 1,
                    pointerEvents: !isFocused && animado ? 'none' : 'auto',
                    transition: animado
                      ? `opacity var(--duracao-tom) var(--curva-tom)`
                      : 'none',
                  }}
                  className="absolute top-8 inset-x-0"
                >
                  <IlustracaoEtapa
                    etapa={(index + 1) as 1 | 2 | 3 | 4}
                    idioma={idioma}
                    className="w-[560px] h-auto"
                  />
                </div>
              );
            })}
          </div>
        </div>

        {/* Mobile: lista + ilustrações */}
        <div className="lg:hidden max-w-2xl mx-auto">
          <h2
            id="titulo-como-trabalho"
            data-revelar
            className="t-display-m mb-10 text-tinta"
          >
            {titulo}
          </h2>

          {/* Lista de etapas */}
          <ol className="space-y-0">
            {comoTrabalho.etapas.map((etapa, index) => {
              const isFocused = emFoco === index;

              return (
                <li
                  key={index}
                  className={`border-t border-linha py-6 relative ${
                    index === comoTrabalho.etapas.length - 1
                      ? 'border-b'
                      : ''
                  }`}
                  aria-current={isFocused ? 'step' : undefined}
                  data-foco={isFocused ? 'sim' : undefined}
                >
                  {/* Trilho container */}
                  <div className="absolute left-[4.5px] top-[24px] flex flex-col items-center pointer-events-none">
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
                    <div className="absolute left-[4px] top-[10px] w-px h-[36px] bg-linha-forte" />

                    {/* Trilho preenchido - 2px com scaleY */}
                    <div
                      className="absolute left-[3px] top-[10px] w-[2px] h-[36px] bg-tinta origin-top"
                      style={{
                        transform: 'scaleY(var(--trilho))',
                        transition: animado
                          ? 'background-color var(--duracao-tom) var(--curva-tom)'
                          : 'none',
                      }}
                    />
                  </div>

                  {/* Conteúdo */}
                  <div className="flex gap-3 items-start pl-6">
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
                      className={`t-titulo-m flex-1 ${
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

          {/* Ilustrações - mobile */}
          {animado ? (
            <div className="absolute inset-x-0 top-0 h-screen pointer-events-none">
              {comoTrabalho.etapas.map((etapa, index) => {
                const isFocused = emFoco === index;

                return (
                  <div
                    key={index}
                    style={{
                      opacity: isFocused ? 1 : 0,
                      pointerEvents: isFocused ? 'auto' : 'none',
                      transition: `opacity var(--duracao-tom) var(--curva-tom)`,
                    }}
                    className="absolute inset-0 flex items-center justify-center"
                  >
                    <IlustracaoEtapa
                      etapa={(index + 1) as 1 | 2 | 3 | 4}
                      idioma={idioma}
                      className="w-[320px] h-auto"
                    />
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="mt-8 space-y-8">
              {comoTrabalho.etapas.map((etapa, index) => (
                <div key={index}>
                  <IlustracaoEtapa
                    etapa={(index + 1) as 1 | 2 | 3 | 4}
                    idioma={idioma}
                    className="w-[320px] h-auto"
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
