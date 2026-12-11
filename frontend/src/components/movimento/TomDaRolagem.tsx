'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { registrarPlugins } from '@/lib/movimento';

export function TomDaRolagem() {
  const triggersRef = useRef<Array<ScrollTrigger>>([]);
  const ctxRef = useRef<gsap.Context | null>(null);

  useEffect(() => {
    registrarPlugins();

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

      blocos.forEach((bloco) => {
        const tom = bloco.dataset.tom || 'escuro';

        const trigger = ScrollTrigger.create({
          trigger: bloco,
          start: () => 'top ' + obterLinhaDoCabecalho(),
          end: () => 'bottom ' + obterLinhaDoCabecalho(),
          invalidateOnRefresh: true,
          onEnter: () => {
            document.documentElement.dataset.tomCabecalho = tom;
          },
          onEnterBack: () => {
            document.documentElement.dataset.tomCabecalho = tom;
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

    // Cria contexto para gerenciar todos os triggers (mesmo com movimento reduzido)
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
