'use client';

import { useSyncExternalStore } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import SplitText from 'gsap/SplitText';
import CustomEase from 'gsap/CustomEase';

let pluginsRegistrados = false;

export function registrarPlugins(): void {
  if (pluginsRegistrados) return;

  gsap.registerPlugin(ScrollTrigger, SplitText, CustomEase);
  pluginsRegistrados = true;
}

function lerToken(nome: string): string {
  if (typeof document === 'undefined') return '';
  return getComputedStyle(document.documentElement).getPropertyValue(nome).trim();
}

// Duração do token em segundos (aceita "240ms" ou "0.24s").
export function duracaoToken(nome: string): number {
  const valor = lerToken(nome);
  const numero = parseFloat(valor);
  if (Number.isNaN(numero)) return 0;
  return valor.endsWith('ms') ? numero / 1000 : numero;
}

export function numeroToken(nome: string): number {
  const numero = parseFloat(lerToken(nome));
  return Number.isNaN(numero) ? 0 : numero;
}

// Curva do token como easing do GSAP: cubic-bezier vira CustomEase; palavras-chave CSS passam direto.
export function curvaToken(nome: string): string {
  registrarPlugins();
  const valor = lerToken(nome);
  const bezier = valor.match(/^cubic-bezier\((.+)\)$/);
  if (!bezier) return valor || 'none';
  const id = `token${nome}`;
  if (!gsap.parseEase(id)) CustomEase.create(id, bezier[1]);
  return id;
}

export function movimentoReduzido(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function subscribe(callback: () => void) {
  if (typeof window === 'undefined') return () => {};
  const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  mediaQuery.addEventListener('change', callback);
  return () => mediaQuery.removeEventListener('change', callback);
}

export function useMovimentoReduzido(): boolean {
  const getSnapshot = () => movimentoReduzido();
  const getServerSnapshot = () => false;

  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export function revelarPorLinha(
  el: HTMLElement,
  opcoes?: { gatilho?: 'rolagem' | 'carregamento'; atraso?: number }
): () => void {
  registrarPlugins();

  if (movimentoReduzido()) {
    return () => {};
  }

  const ctx = gsap.context(() => {
    const split = new SplitText(el, { type: 'lines' });
    const lines = split.lines as HTMLElement[];

    lines.forEach((line: HTMLElement) => {
      line.style.overflow = 'hidden';
    });

    const deslocamento = numeroToken('--deslocamento-revelar');
    const duracao = duracaoToken('--dur-longa');
    const escalonado = duracaoToken('--atraso-escalonado');
    const curva = curvaToken('--curva-movimento');

    gsap.set(lines, { y: deslocamento, opacity: 0 });

    const gatilho = opcoes?.gatilho || 'rolagem';
    const atraso = opcoes?.atraso ?? 0;

    if (gatilho === 'carregamento') {
      const handleCarregamento = () => {
        lines.forEach((line: HTMLElement, i: number) => {
          gsap.to(line, {
            y: 0,
            opacity: 1,
            duration: duracao,
            delay: i * escalonado + atraso,
            ease: curva,
          });
        });
      };

      aguardarCarregamento().then(() => {
        handleCarregamento();
      });
    } else {
      lines.forEach((line: HTMLElement, i: number) => {
        ScrollTrigger.create({
          trigger: el,
          start: 'top 80%',
          onEnter: () => {
            gsap.to(line, {
              y: 0,
              opacity: 1,
              duration: duracao,
              delay: i * escalonado + atraso,
              ease: curva,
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

// Revela por rolagem os elementos [data-revelar-item], uma vez cada. O estado inicial oculto
// só existe depois que o JS marca o elemento (sem JS ou com movimento reduzido, tudo visível).
export function revelarItens(): () => void {
  if (movimentoReduzido()) return () => {};

  const itens = Array.from(document.querySelectorAll<HTMLElement>('[data-revelar-item]'));
  const observador = new IntersectionObserver(
    (entradas) => {
      entradas.forEach((entrada) => {
        if (!entrada.isIntersecting) return;
        (entrada.target as HTMLElement).dataset.revelarEstado = 'visivel';
        observador.unobserve(entrada.target);
      });
    },
    { rootMargin: '0px 0px -10% 0px' }
  );

  itens.forEach((item) => {
    const caixa = item.getBoundingClientRect();
    if (caixa.top < window.innerHeight && caixa.bottom > 0) {
      item.dataset.revelarEstado = 'visivel';
      return;
    }
    item.dataset.revelarEstado = 'oculto';
    observador.observe(item);
  });

  return () => {
    observador.disconnect();
    itens.forEach((item) => {
      delete item.dataset.revelarEstado;
    });
  };
}

// Desloca o elemento em X, de 0 até o valor do token, conforme a rolagem da seção.
export function paralaxeHorizontal(
  el: HTMLElement,
  secao: HTMLElement,
  sentido: 1 | -1 = -1
): () => void {
  registrarPlugins();

  if (movimentoReduzido()) {
    return () => {};
  }

  const deslocamento = numeroToken('--deslocamento-paralaxe');
  if (deslocamento === 0) return () => {};

  const ctx = gsap.context(() => {
    gsap.fromTo(
      el,
      { x: 0 },
      {
        x: sentido * deslocamento,
        ease: 'none',
        scrollTrigger: {
          trigger: secao,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.3,
        },
      }
    );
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
  registrarPlugins();

  if (movimentoReduzido()) {
    return () => {};
  }

  const ctx = gsap.context(() => {
    const atualizar = (trigger: ScrollTrigger) => {
      const progresso = trigger.progress;
      const indice = Math.floor(progresso * opcoes.quantidade);
      const indiceLimitado = Math.min(indice, opcoes.quantidade - 1);
      opcoes.aoMudar(indiceLimitado, progresso);
    };

    ScrollTrigger.create({
      trigger: opcoes.secao,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: atualizar,
      onRefresh: atualizar,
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

export function usePodeAnimar(): boolean {
  const getSnapshot = () => !movimentoReduzido();
  const getServerSnapshot = () => false;

  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
