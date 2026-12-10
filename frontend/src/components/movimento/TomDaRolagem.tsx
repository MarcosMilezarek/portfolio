'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { movimentoReduzido } from '@/lib/movimento';

export function TomDaRolagem() {
  const triggersRef = useRef<Array<ScrollTrigger>>([]);
  const ctxRef = useRef<gsap.Context | null>(null);

  useEffect(() => {
    function obterLinhaDoCabecalho(): number {
      const cabecalho = document.querySelector<HTMLElement>('[data-cabecalho]');
      if (!cabecalho) return 84; // Padrão: desktop
      return cabecalho.getBoundingClientRect().bottom;
    }

    function aplicarTomInicial() {
      const linha = obterLinhaDoCabecalho();
      const blocos = document.querySelectorAll<HTMLElement>('[data-tom]');
      let tomAtual = 'escuro';

      blocos.forEach((bloco) => {
        const rect = bloco.getBoundingClientRect();
        if (rect.top <= linha && rect.bottom > linha) {
          tomAtual = bloco.dataset.tom || 'escuro';
        }
      });

      document.documentElement.dataset.tomCabecalho = tomAtual;
    }

    function criarTriggers() {
      const blocos = document.querySelectorAll<HTMLElement>('[data-tom]');
      const reduzido = movimentoReduzido();

      blocos.forEach((bloco) => {
        const tom = bloco.dataset.tom || 'escuro';

        const trigger = ScrollTrigger.create({
          trigger: bloco,
          start: () => {
            const linha = obterLinhaDoCabecalho();
            const rect = bloco.getBoundingClientRect();
            return `top ${linha - rect.top}px`;
          },
          end: () => {
            const linha = obterLinhaDoCabecalho();
            const rect = bloco.getBoundingClientRect();
            return `bottom ${linha - rect.top}px`;
          },
          invalidateOnRefresh: true,
          onEnter: () => {
            if (!reduzido) {
              document.documentElement.dataset.tomCabecalho = tom;
            }
          },
          onEnterBack: () => {
            if (!reduzido) {
              document.documentElement.dataset.tomCabecalho = tom;
            }
          },
        });

        triggersRef.current.push(trigger);
      });

      // Aplica o tom do bloco que já contém a linha ao montar
      aplicarTomInicial();
    }

    function limpazTriggers() {
      triggersRef.current.forEach((trigger) => {
        trigger.kill();
      });
      triggersRef.current = [];
    }

    if (movimentoReduzido()) {
      // Com movimento reduzido, aplica o tom do bloco que contém a linha do cabeçalho imediatamente
      aplicarTomInicial();
      return;
    }

    // Registra o plugin
    gsap.registerPlugin(ScrollTrigger);

    // Cria contexto para gerenciar todos os triggers
    const ctx = gsap.context(() => {
      criarTriggers();
    });

    ctxRef.current = ctx;

    // Listener para refresh
    const handleRefresh = () => {
      limpazTriggers();
      criarTriggers();
    };

    ScrollTrigger.addEventListener('refresh', handleRefresh);

    return () => {
      ScrollTrigger.removeEventListener('refresh', handleRefresh);
      limpazTriggers();
      ctx.revert();
    };
  }, []);

  return null;
}
