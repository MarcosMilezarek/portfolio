'use client';

import { useEffect, useRef, useState } from 'react';
import { focoPorRolagem, movimentoReduzido } from '@/lib/movimento';
import ScrollTrigger from 'gsap/ScrollTrigger';

interface UseEtapaEmFocoReturn {
  secaoRef: React.RefObject<HTMLElement | null>;
  emFoco: number;
  animado: boolean;
}

export function useEtapaEmFoco(quantidade: number): UseEtapaEmFocoReturn {
  const secaoRef = useRef<HTMLElement>(null);
  const [emFoco, setEmFoco] = useState(0);
  const [animado, setAnimado] = useState(false);

  // Decide animado com leitura direta de window, reage à mudança de preferência
  useEffect(() => {
    const updateAnimado = () => {
      setAnimado(!movimentoReduzido());
    };

    // Atualiza ao montar
    updateAnimado();

    // Ouve mudança da mídia
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    mediaQuery.addEventListener('change', updateAnimado);

    return () => {
      mediaQuery.removeEventListener('change', updateAnimado);
    };
  }, []);

  // Cria gatilhos de foco e trilho
  useEffect(() => {
    const secao = secaoRef.current;
    if (!secao) return;

    const handleMudar = (_indice: number, progresso: number) => {
      setEmFoco(_indice);

      // Calcula --trilho: (progresso * quantidade - 0.5) / (quantidade - 1), limitado a 0..1
      const trilho = Math.max(0, Math.min(1, (progresso * quantidade - 0.5) / (quantidade - 1)));
      secao.style.setProperty('--trilho', String(trilho));
    };

    // Com redução de movimento, não cria ScrollTrigger
    const cleanup = focoPorRolagem({
      secao,
      quantidade,
      aoMudar: handleMudar,
    });

    return () => {
      cleanup();
    };
  }, [quantidade]);

  // Refresh ScrollTrigger após animado ser aplicado
  useEffect(() => {
    if (!animado) return;

    const secao = secaoRef.current;
    if (!secao) return;

    // Aguarda o próximo quadro para garantir que a mudança de height foi aplicada
    const rafId = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    return () => {
      cancelAnimationFrame(rafId);
    };
  }, [animado]);

  return { secaoRef, emFoco, animado };
}
