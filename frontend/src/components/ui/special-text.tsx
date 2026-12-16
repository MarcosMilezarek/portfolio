'use client';

// Adaptado de https://spell.sh/r/special-text.json

import { Fragment, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useInView } from 'motion/react';
import { usePodeAnimar } from '@/lib/movimento';

interface SpecialTextProps {
  children: string;
  speed?: number;
  delay?: number;
  className?: string;
  inView?: boolean;
  once?: boolean;
  replay?: boolean;
  replaySpeed?: number;
}

const RANDOM_CHARS = '_!X$0-+*#';

function getRandomChar(prevChar?: string): string {
  let char: string;
  do {
    char = RANDOM_CHARS[Math.floor(Math.random() * RANDOM_CHARS.length)];
  } while (char === prevChar);
  return char;
}

// Os espaços do texto original são mantidos em todos os quadros: as quebras de
// linha ficam nos mesmos pontos e a linha não muda de altura durante o efeito.
function getRandomRest(text: string, from: number, chars: string[]): void {
  for (let i = from; i < text.length; i++) {
    chars.push(text[i] === ' ' ? ' ' : getRandomChar());
  }
}

function frame(text: string, step: number): string {
  const length = text.length;
  const chars: string[] = [];

  if (step < length * 2) {
    // Fase 1: caracteres aleatórios surgem da esquerda para a direita.
    const currentLength = Math.min(step + 1, length);
    for (let i = 0; i < currentLength; i++) {
      chars.push(text[i] === ' ' ? ' ' : getRandomChar(chars[i - 1]));
    }
    for (let i = currentLength; i < length; i++) {
      chars.push(text[i] === ' ' ? ' ' : ' ');
    }
    return chars.join('');
  }

  // Fase 2: o texto real é revelado da esquerda para a direita.
  const phaseStep = step - length * 2;
  const revealedCount = Math.floor(phaseStep / 2);
  for (let i = 0; i < revealedCount && i < length; i++) {
    chars.push(text[i]);
  }
  if (revealedCount < length) {
    if (text[revealedCount] === ' ') {
      chars.push(' ');
    } else {
      chars.push(phaseStep % 2 === 0 ? '_' : getRandomChar());
    }
  }
  getRandomRest(text, chars.length, chars);
  return chars.join('');
}

export function SpecialText({
  children,
  speed = 20,
  delay = 0,
  className = '',
  inView = false,
  once = true,
  replay = false,
  replaySpeed = 12,
}: SpecialTextProps) {
  const containerRef = useRef<HTMLSpanElement>(null);
  const isInView = useInView(containerRef, { once, margin: '-100px' });
  const podeAnimar = usePodeAnimar();
  const shouldAnimate = podeAnimar && (inView ? isInView : true);
  const text = children;
  const rodando = useRef(false);
  const jaCompletou = useRef(false);
  const replayAnterior = useRef(replay);
  const cancelarReplay = useRef<(() => void) | null>(null);
  const [displayText, setDisplayText] = useState<string>('');
  const palavras = useMemo(
    () =>
      text.split(' ').map((palavra, indice, lista) => ({
        texto: palavra,
        inicio: lista.slice(0, indice).reduce((soma, anterior) => soma + anterior.length + 1, 0),
      })),
    [text],
  );

  // Roda a sequência de quadros e devolve o cancelamento. `rodando` evita
  // sobrepor sequências; `jaCompletou` libera o replay depois da primeira entrada.
  const tocar = useCallback(
    (velocidade: number, atrasoEmSegundos: number) => {
      const totalSteps = text.length * 4;
      let step = 0;
      let interval: ReturnType<typeof setInterval> | null = null;
      rodando.current = true;

      const tick = () => {
        if (step >= totalSteps - 1) {
          setDisplayText(text);
          rodando.current = false;
          jaCompletou.current = true;
          if (interval) {
            clearInterval(interval);
            interval = null;
          }
          return;
        }
        setDisplayText(frame(text, step));
        step += 1;
      };

      const start = () => {
        interval = setInterval(tick, velocidade);
      };

      const startTimeout = atrasoEmSegundos > 0 ? setTimeout(start, atrasoEmSegundos * 1000) : null;
      if (startTimeout === null) {
        start();
      }

      return () => {
        if (startTimeout !== null) {
          clearTimeout(startTimeout);
        }
        if (interval) {
          clearInterval(interval);
        }
        rodando.current = false;
      };
    },
    [text],
  );

  useEffect(() => {
    if (!shouldAnimate) {
      return;
    }
    return tocar(speed, delay);
  }, [shouldAnimate, tocar, speed, delay]);

  useEffect(() => {
    const subiu = replay && !replayAnterior.current;
    replayAnterior.current = replay;
    if (subiu && podeAnimar && jaCompletou.current && !rodando.current) {
      cancelarReplay.current = tocar(replaySpeed, 0);
    }
  }, [replay, podeAnimar, tocar, replaySpeed]);

  useEffect(() => () => cancelarReplay.current?.(), [tocar]);

  // O texto final fica no HTML (leitores de tela e HTML exportado). Com o
  // movimento permitido, cada letra real fica invisível no fluxo (reserva a
  // largura, a altura e as quebras finais) e o caractere do quadro atual é
  // desenhado por cima, centralizado na célula da letra: nada se desloca.
  return (
    <span ref={containerRef} className={`block ${className}`}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {podeAnimar
          ? palavras.map((palavra) => (
              <Fragment key={palavra.inicio}>
                {palavra.inicio > 0 && ' '}
                <span className="whitespace-nowrap">
                  {Array.from(palavra.texto).map((char, offset) => {
                    const atual = displayText[palavra.inicio + offset];
                    const aleatorio = atual !== undefined && atual !== ' ' && atual !== char;
                    return (
                      <span key={offset} className="relative inline-block">
                        <span className="invisible">{char}</span>
                        <span
                          className={`absolute inset-0 text-center ${aleatorio ? 'text-acento-texto' : ''}`}
                        >
                          {atual}
                        </span>
                      </span>
                    );
                  })}
                </span>
              </Fragment>
            ))
          : text}
      </span>
    </span>
  );
}
