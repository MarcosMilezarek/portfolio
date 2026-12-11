'use client';

import { useEffect, useRef } from 'react';
import { concluirCarregamento, useMovimentoReduzido } from '@/lib/movimento';

export default function Carregamento() {
  const refConteiner = useRef<HTMLDivElement>(null);
  const temMovimentoReduzido = useMovimentoReduzido();

  useEffect(() => {
    // Se movimento reduzido está ativo, conclui imediatamente
    if (temMovimentoReduzido) {
      concluirCarregamento();
      return;
    }

    // Registra no sessionStorage
    try {
      sessionStorage.setItem('mm:carregamento', '1');
    } catch {
      // Ignora erro de sessionStorage
    }

    const conteiner = refConteiner.current;

    if (!conteiner) return;

    // Handler para animationend do contêiner (saída com opacity)
    // Ignora eventos que vêm de elementos filhos
    const handleContainerAnimEnd = (e: AnimationEvent) => {
      // Apenas processa eventos do próprio contêiner, não de filhos
      if (e.target === conteiner) {
        // Remove o elemento após a animação de saída
        if (conteiner.parentNode) {
          conteiner.remove();
        }
      }
    };

    conteiner.addEventListener('animationend', handleContainerAnimEnd);

    // Timeout de segurança: 600ms (duração) + 250ms (duração saída) + 400ms (margem) = 1250ms
    // Chama concluirCarregamento() além de tentar remover, como rede de segurança
    const timeoutRemocao = setTimeout(() => {
      concluirCarregamento();
      if (conteiner.parentNode) {
        conteiner.remove();
      }
    }, 1250);

    return () => {
      conteiner.removeEventListener('animationend', handleContainerAnimEnd);
      clearTimeout(timeoutRemocao);
    };
  }, [temMovimentoReduzido]);

  return (
    <>
      <noscript>
        <style>{'.carregamento { display: none; }'}</style>
      </noscript>
      <script
        dangerouslySetInnerHTML={{
          __html: `try { if (typeof sessionStorage !== 'undefined' && sessionStorage.getItem('mm:carregamento')) { document.documentElement.dataset.carregamento = 'fim'; } } catch (e) {}`,
        }}
      />
      <div
        ref={refConteiner}
        className="carregamento"
        aria-hidden="true"
        inert
      >
        <div className="carregamento__monograma">MM</div>
        <div className="carregamento__rodape">
          <div className="carregamento__contador" />
          <div className="carregamento__barra" />
        </div>
      </div>
    </>
  );
}
