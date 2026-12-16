'use client';

import type { Idioma } from '@/lib/idioma';
import { traduzir } from '@/lib/idioma';
import { comoTrabalho } from '@/conteudo/inicio/como-trabalho';
import { SpecialText } from '@/components/ui/special-text';
import {
  BuildCiVisual,
  DeployVisual,
  ModelingVisual,
  RequirementsVisual,
} from './ProcessVisuals';
import styles from './ComoTrabalho.module.css';
import { useEtapaEmFoco } from './useEtapaEmFoco';

interface ComoTrabalhoProps {
  idioma: Idioma;
}

// Espelha --atraso-escalonado (80 ms).
const ATRASO_ENTRE_ETAPAS = 0.08;

const visuais = {
  '01': RequirementsVisual,
  '02': ModelingVisual,
  '03': BuildCiVisual,
  '04': DeployVisual,
} as const;

function PainelDaEtapa({ numero }: { numero: keyof typeof visuais }) {
  const Visual = visuais[numero];

  return (
    <div aria-hidden="true" data-painel-etapa={numero} className={styles.painel}>
      <div className={styles.placa}>
        <Visual size="clamp(8rem, 26vw, 16rem)" />
      </div>
    </div>
  );
}

export default function ComoTrabalho({ idioma }: ComoTrabalhoProps) {
  const { secaoRef, emFoco, fixo } = useEtapaEmFoco(comoTrabalho.etapas.length);

  return (
    <section
      ref={secaoRef}
      id="como-trabalho"
      data-tom="claro"
      className={`tom-claro bg-fundo px-5 text-tinta lg:px-16 ${fixo ? 'h-[320svh]' : 'py-24 lg:py-32'}`}
      aria-labelledby="titulo-como-trabalho"
    >
      <div
        className={`mx-auto ${
          fixo
            ? 'sticky top-20 grid h-[calc(100svh-5rem)] max-w-6xl grid-cols-[minmax(0,1fr)_minmax(0,.9fr)] items-center gap-8 lg:gap-12 xl:gap-24'
            : 'max-w-2xl'
        }`}
      >
        <div className="min-w-0">
          <h2 id="titulo-como-trabalho" data-revelar className="t-display-m mb-8 lg:mb-10">
            {traduzir(comoTrabalho.titulo, idioma)}
          </h2>

          <ol className="border-b border-linha">
            {comoTrabalho.etapas.map((etapa, index) => {
              const emDestaque = emFoco === index;
              const esmaecida = emFoco !== null && !emDestaque;

              return (
                <li
                  key={etapa.numero}
                  data-etapa
                  aria-current={emDestaque ? 'step' : undefined}
                  className="border-t border-linha py-4 lg:py-5"
                >
                  <div
                    className={`flex items-baseline gap-3 motion-safe:transition-[color,translate] motion-safe:duration-[var(--duracao-tom)] motion-safe:ease-[var(--curva-tom)] sm:gap-4 ${
                      esmaecida ? 'text-esmaecida' : 'text-tinta'
                    } ${fixo && emDestaque ? 'translate-x-4' : ''}`}
                  >
                    <span
                      aria-hidden="true"
                      className={`inline-block size-2 shrink-0 ${emDestaque ? 'bg-acento-texto' : 'bg-transparent'}`}
                    />
                    <span aria-hidden="true" className="rotulo shrink-0">
                      {etapa.numero}
                    </span>
                    <h3 className="t-titulo-l min-w-0">
                      <SpecialText
                        inView
                        once
                        delay={index * ATRASO_ENTRE_ETAPAS}
                        replay={emDestaque}
                        replaySpeed={12}
                      >
                        {traduzir(etapa.titulo, idioma)}
                      </SpecialText>
                    </h3>
                  </div>

                  {!fixo && (
                    <div data-visual-em-fluxo className="mt-4">
                      <PainelDaEtapa numero={etapa.numero} />
                    </div>
                  )}
                </li>
              );
            })}
          </ol>
        </div>

        {fixo && (
          <div aria-hidden="true" data-quadro-etapas className={styles.quadro}>
            <div data-faixa-etapas className={styles.faixa}>
              {comoTrabalho.etapas.map((etapa) => (
                <PainelDaEtapa key={etapa.numero} numero={etapa.numero} />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
