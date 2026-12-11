'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import {
  curvaToken,
  duracaoToken,
  focoPorRolagem,
  numeroToken,
  registrarPlugins,
  useMovimentoReduzido,
} from '@/lib/movimento';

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
    let frameFaixa = 0;

    const contexto = gsap.context(() => {
      if (faixa) {
        let etapaAtual = -1;

        limparFoco = focoPorRolagem({
          secao,
          quantidade,
          aoMudar: (indice) => {
            if (indice === etapaAtual) return;

            faixa.style.setProperty('--etapa', String(indice));
            if (etapaAtual === -1) {
              // Habilita a transição só depois da posição inicial, sem animar a entrada.
              frameFaixa = requestAnimationFrame(() => faixa.setAttribute('data-animar', ''));
            }

            etapaAtual = indice;
            setEmFoco(indice);
          },
        });
        return;
      }

      const duracao = duracaoToken('--dur-media');
      const curva = curvaToken('--curva-movimento');
      const deslocamento = numeroToken('--deslocamento-revelar');

      const etapas = gsap.utils.toArray<HTMLElement>('[data-etapa]', secao);
      etapas.forEach((etapa, indice) => {
        const visual = etapa.querySelector<HTMLElement>('[data-visual-em-fluxo]');
        if (!visual) return;

        gsap.fromTo(visual, { y: deslocamento, opacity: 0.75 }, {
          y: 0,
          opacity: 1,
          duration: duracao,
          ease: curva,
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
      cancelAnimationFrame(frameFaixa);
      limparFoco?.();
      contexto.revert();
    };
  }, [fixo, quantidade, reduzido]);

  return { secaoRef, emFoco: reduzido ? null : emFoco, fixo };
}
