'use client';

import { useEffect, useRef, useState } from 'react';
import { focoPorRolagem, useMovimentoReduzido } from '@/lib/movimento';

interface UseEtapaEmFocoReturn {
  secaoRef: React.RefObject<HTMLElement | null>;
  emFoco: number;
  animado: boolean;
}

export function useEtapaEmFoco(quantidade: number): UseEtapaEmFocoReturn {
  const secaoRef = useRef<HTMLElement>(null);
  const [emFoco, setEmFoco] = useState(0);
  const [animado, setAnimado] = useState(false);
  const montadomRef = useRef(false);
  const movimentoReduzido = useMovimentoReduzido();

  useEffect(() => {
    // Na primeira montagem, ativa animado se não há redução de movimento
    if (!montadomRef.current) {
      montadomRef.current = true;
      if (!movimentoReduzido) {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setAnimado(true);
      }
    }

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
  }, [quantidade, movimentoReduzido]);

  return { secaoRef, emFoco, animado };
}
