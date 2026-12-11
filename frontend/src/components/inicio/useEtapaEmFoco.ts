'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { focoPorRolagem, registrarPlugins, useMovimentoReduzido } from '@/lib/movimento';

const TELA_PARA_FIXAR = '(min-width: 48rem) and (min-height: 38rem)';

function observarTamanho(aoMudar: () => void) {
  const midia = window.matchMedia(TELA_PARA_FIXAR);
  midia.addEventListener('change', aoMudar);
  return () => midia.removeEventListener('change', aoMudar);
}

function podeFixar() {
  return window.matchMedia(TELA_PARA_FIXAR).matches;
}

export function useEtapaEmFoco(quantidade: number) {
  const secaoRef = useRef<HTMLElement>(null);
  const [emFoco, setEmFoco] = useState<number | null>(null);
  const reduzido = useMovimentoReduzido();
  const telaPermiteFixar = useSyncExternalStore(observarTamanho, podeFixar, () => false);
  const fixo = telaPermiteFixar && !reduzido;

  useEffect(() => {
    const secao = secaoRef.current;
    if (!secao || reduzido) return;

    registrarPlugins();

    const faixa = secao.querySelector<HTMLElement>('[data-faixa-etapas]');
    let limparFoco: (() => void) | undefined;

    const contexto = gsap.context(() => {
      if (faixa) {
        let etapaAtual = -1;
        const deslizar = gsap.quickTo(faixa, 'yPercent', {
          duration: 0.62,
          ease: 'power3.inOut',
        });

        limparFoco = focoPorRolagem({
          secao,
          quantidade,
          aoMudar: (indice) => {
            if (indice === etapaAtual) return;

            const destino = -100 * indice;
            if (etapaAtual === -1) {
              gsap.set(faixa, { yPercent: destino });
            } else {
              deslizar(destino);
            }

            etapaAtual = indice;
            setEmFoco(indice);
          },
        });
        return;
      }

      const etapas = gsap.utils.toArray<HTMLElement>('[data-etapa]', secao);
      etapas.forEach((etapa, indice) => {
        const visual = etapa.querySelector<HTMLElement>('[data-visual-em-fluxo]');
        if (!visual) return;

        gsap.fromTo(visual, { y: 14, opacity: 0.75 }, {
          y: 0,
          opacity: 1,
          duration: 0.45,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: etapa, start: 'top 85%', once: true },
        });

        ScrollTrigger.create({
          trigger: etapa,
          start: 'top 60%',
          end: 'bottom 60%',
          onEnter: () => setEmFoco(indice),
          onEnterBack: () => setEmFoco(indice),
        });
      });
    }, secao);

    const frame = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => {
      cancelAnimationFrame(frame);
      limparFoco?.();
      contexto.revert();
    };
  }, [fixo, quantidade, reduzido]);

  return { secaoRef, emFoco: reduzido ? null : emFoco, fixo };
}
