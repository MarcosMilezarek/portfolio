'use client';

import { useSyncExternalStore } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import SplitText from 'gsap/SplitText';

let pluginsRegistrados = false;

export function registrarPlugins(): void {
  if (pluginsRegistrados) return;

  gsap.registerPlugin(ScrollTrigger, SplitText);
  pluginsRegistrados = true;
}

export function movimentoReduzido(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function useMovimentoReduzido(): boolean {
  const subscribe = (callback: () => void) => {
    if (typeof window === 'undefined') return () => {};
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    mediaQuery.addEventListener('change', callback);
    return () => mediaQuery.removeEventListener('change', callback);
  };

  const getSnapshot = () => movimentoReduzido();
  const getServerSnapshot = () => false;

  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export function revelarPorLinha(
  el: HTMLElement,
  opcoes?: { gatilho?: 'rolagem' | 'carregamento'; atraso?: number }
): () => void {
  if (movimentoReduzido()) {
    return () => {};
  }

  const ctx = gsap.context(() => {
    const split = new SplitText(el, { type: 'lines' });
    const lines = split.lines as HTMLElement[];

    lines.forEach((line: HTMLElement) => {
      line.style.overflow = 'hidden';
    });

    gsap.set(lines, { y: 24, opacity: 0 });

    const gatilho = opcoes?.gatilho || 'rolagem';
    const atraso = opcoes?.atraso ?? 0;

    if (gatilho === 'carregamento') {
      const handleCarregamento = () => {
        lines.forEach((line: HTMLElement, i: number) => {
          gsap.to(line, {
            y: 0,
            opacity: 1,
            duration: 0.9,
            delay: i * 0.08 + atraso,
            ease: 'expo.out',
          });
        });
      };

      if (document.documentElement.dataset.carregamento === 'fim') {
        handleCarregamento();
      } else {
        const handler = () => {
          handleCarregamento();
          document.removeEventListener('carregamento:fim', handler);
        };
        document.addEventListener('carregamento:fim', handler);
      }
    } else {
      lines.forEach((line: HTMLElement, i: number) => {
        ScrollTrigger.create({
          trigger: el,
          start: 'top 80%',
          onEnter: () => {
            gsap.to(line, {
              y: 0,
              opacity: 1,
              duration: 0.9,
              delay: i * 0.08 + atraso,
              ease: 'expo.out',
            });
          },
        });
      });
    }
  });

  return () => {
    ctx.revert();
  };
}

export function focoPorRolagem(opcoes: {
  secao: HTMLElement;
  quantidade: number;
  aoMudar: (indice: number, progresso: number) => void;
}): () => void {
  if (movimentoReduzido()) {
    return () => {};
  }

  const ctx = gsap.context(() => {
    ScrollTrigger.create({
      trigger: opcoes.secao,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (self) => {
        const progresso = self.progress;
        const indice = Math.floor(progresso * opcoes.quantidade);
        const indiceLimitado = Math.min(indice, opcoes.quantidade - 1);
        opcoes.aoMudar(indiceLimitado, progresso);
      },
    });
  });

  return () => {
    ctx.revert();
  };
}

export function concluirCarregamento(): void {
  document.documentElement.dataset.carregamento = 'fim';
  document.dispatchEvent(new Event('carregamento:fim'));
}

export function carregamentoConcluido(): boolean {
  return document.documentElement.dataset.carregamento === 'fim';
}

export async function aguardarCarregamento(limiteMs: number = 2500): Promise<void> {
  if (carregamentoConcluido()) {
    return Promise.resolve();
  }

  return new Promise((resolve) => {
    const timeout = setTimeout(resolve, limiteMs);
    const handler = () => {
      clearTimeout(timeout);
      document.removeEventListener('carregamento:fim', handler);
      resolve();
    };
    document.addEventListener('carregamento:fim', handler);
  });
}
