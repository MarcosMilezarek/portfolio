'use client';

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  ReactNode,
} from 'react';
import { usePathname } from 'next/navigation';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import {
  registrarPlugins,
  movimentoReduzido,
  revelarPorLinha,
  revelarItens,
} from '@/lib/movimento';

interface ContextoMovimento {
  pausarRolagem: () => void;
  retomarRolagem: () => void;
  irAoTopo: () => void;
  rolarAte: (alvo: HTMLElement) => void;
}

const ContextoMovimentoComponent = createContext<ContextoMovimento | undefined>(
  undefined
);

interface ProvedorMovimentoProps {
  children: ReactNode;
}

export function ProvedorMovimento({ children }: ProvedorMovimentoProps) {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);
  const ctxRef = useRef<gsap.Context | null>(null);
  const limpezeRef = useRef<Array<() => void>>([]);
  const tickerFuncRef = useRef<((t: number) => void) | null>(null);
  const rolagemPausadaRef = useRef(false);
  const alvoPendenteRef = useRef<HTMLElement | null>(null);

  // Leva o foco à seção sem rolar, para o teclado continuar de lá
  const focarAlvo = useCallback((alvo: HTMLElement) => {
    if (!alvo.hasAttribute('tabindex')) alvo.setAttribute('tabindex', '-1');
    alvo.focus({ preventScroll: true });
  }, []);

  const executarRolagem = useCallback(
    (alvo: HTMLElement) => {
      if (lenisRef.current && !movimentoReduzido()) {
        lenisRef.current.scrollTo(alvo, {
          onComplete: () => focarAlvo(alvo),
        });
      } else {
        window.scrollTo(0, alvo.getBoundingClientRect().top + window.scrollY);
        focarAlvo(alvo);
      }
    },
    [focarAlvo]
  );

  // Com a rolagem pausada (menu aberto), guarda o alvo até ela ser retomada
  const rolarAte = useCallback(
    (alvo: HTMLElement) => {
      if (rolagemPausadaRef.current) {
        alvoPendenteRef.current = alvo;
        return;
      }
      executarRolagem(alvo);
    },
    [executarRolagem]
  );

  // Links para âncoras da página atual deslizam em vez de pular
  useEffect(() => {
    const semBarraFinal = (caminho: string) => caminho.replace(/\/$/, '');

    const aoClicar = (event: MouseEvent) => {
      if (
        event.button !== 0 ||
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }
      const link = (event.target as Element | null)?.closest<HTMLAnchorElement>('a[href]');
      if (!link || (link.target && link.target !== '_self') || link.hasAttribute('download')) {
        return;
      }

      const url = new URL(link.href, location.href);
      if (
        url.origin !== location.origin ||
        !url.hash ||
        semBarraFinal(url.pathname) !== semBarraFinal(location.pathname)
      ) {
        return;
      }
      let id: string;
      try {
        id = decodeURIComponent(url.hash.slice(1));
      } catch {
        return;
      }
      const alvo = document.getElementById(id);
      if (!alvo) return;

      event.preventDefault();
      rolarAte(alvo);
      history.pushState(null, '', url.hash);
    };

    document.addEventListener('click', aoClicar, true);
    return () => document.removeEventListener('click', aoClicar, true);
  }, [rolarAte]);

  // Inicializa Lenis e GSAP
  useEffect(() => {
    registrarPlugins();

    const reduzido = movimentoReduzido();

    // Cria contexto GSAP
    const ctx = gsap.context(() => {
      // Sem redução de movimento, cria Lenis
      if (!reduzido) {
        const lenis = new Lenis({
          lerp: 0.1,
          autoRaf: false,
        });

        lenisRef.current = lenis;

        // Liga Lenis a ScrollTrigger e ao gsap.ticker
        lenis.on('scroll', ScrollTrigger.update);
        const tickerFunc = (t: number) => {
          lenis.raf(t * 1000);
        };
        tickerFuncRef.current = tickerFunc;
        gsap.ticker.add(tickerFunc);
        gsap.ticker.lagSmoothing(0);
      }
    });

    ctxRef.current = ctx;

    // Habilita o estado inicial oculto do retrato do Hero (CSS), só com JS ativo
    document.documentElement.dataset.movimento = 'ativo';

    return () => {
      delete document.documentElement.dataset.movimento;
      if (lenisRef.current) {
        lenisRef.current.destroy();
      }
      if (tickerFuncRef.current) {
        gsap.ticker.remove(tickerFuncRef.current);
        tickerFuncRef.current = null;
      }
      ctx.revert();
    };
  }, []);

  // Refresh ao trocar de rota e após fontes carregarem
  useEffect(() => {
    if (!movimentoReduzido()) {
      ScrollTrigger.refresh();
    }

    // Refresh após fontes carregarem
    if (typeof document !== 'undefined' && document.fonts) {
      document.fonts.ready.then(() => {
        if (!movimentoReduzido()) {
          ScrollTrigger.refresh();
        }
      });
    }
  }, [pathname]);

  // Aplica revelação por atributo
  useEffect(() => {
    // Limpa revelações anteriores
    limpezeRef.current.forEach((limpar) => limpar());
    limpezeRef.current = [];

    const aplicarRevelacoes = () => {
      const elementos = document.querySelectorAll('[data-revelar]');
      elementos.forEach((el) => {
        const element = el as HTMLElement;
        const valor = element.getAttribute('data-revelar') || '';
        const gatilho = valor === 'carregamento' ? 'carregamento' : 'rolagem';

        const limpar = revelarPorLinha(element, { gatilho: gatilho as 'rolagem' | 'carregamento' });
        limpezeRef.current.push(limpar);
      });
    };

    aplicarRevelacoes();
    limpezeRef.current.push(revelarItens());

    return () => {
      limpezeRef.current.forEach((limpar) => limpar());
      limpezeRef.current = [];
    };
  }, [pathname]);

  // Funções do contexto
  const pausarRolagem = () => {
    if (lenisRef.current) {
      lenisRef.current.stop();
    }
    document.documentElement.style.overflow = 'hidden';
    rolagemPausadaRef.current = true;
  };

  const retomarRolagem = () => {
    if (lenisRef.current) {
      lenisRef.current.start();
    }
    document.documentElement.style.overflow = '';
    rolagemPausadaRef.current = false;

    const pendente = alvoPendenteRef.current;
    alvoPendenteRef.current = null;
    if (pendente) {
      requestAnimationFrame(() => executarRolagem(pendente));
    }
  };

  const irAoTopo = () => {
    window.scrollTo(0, 0);
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true, force: true });
    }
  };


  const valor: ContextoMovimento = {
    pausarRolagem,
    retomarRolagem,
    irAoTopo,
    rolarAte,
  };

  return (
    <ContextoMovimentoComponent.Provider value={valor}>
      {children}
    </ContextoMovimentoComponent.Provider>
  );
}

export function useMovimento(): ContextoMovimento {
  const contexto = useContext(ContextoMovimentoComponent);
  if (!contexto) {
    throw new Error(
      'useMovimento deve ser usado dentro de ProvedorMovimento'
    );
  }
  return contexto;
}
