'use client';

import { useEffect, useRef } from 'react';
import { concluirCarregamento, useMovimentoReduzido } from '@/lib/movimento';

export default function Carregamento() {
  const refConteiner = useRef<HTMLDivElement>(null);
  const refBarra = useRef<HTMLDivElement>(null);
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
    const barra = refBarra.current;

    if (!conteiner || !barra) return;

    // Handler para animationend da barra (duração 0,6s)
    const handleBarraAnimEnd = () => {
      concluirCarregamento();
    };

    // Handler para animationend do contêiner (saída com opacity)
    const handleConteinirAnimEnd = () => {
      // Remove o elemento após a animação de saída
      if (conteiner.parentNode) {
        conteiner.remove();
      }
    };

    barra.addEventListener('animationend', handleBarraAnimEnd);
    conteiner.addEventListener('animationend', handleConteinirAnimEnd);

    // Timeout de segurança: 600ms (duração) + 250ms (duração saída) + 400ms (margem) = 1250ms
    const timeoutRemocao = setTimeout(() => {
      if (conteiner.parentNode) {
        conteiner.remove();
      }
    }, 1250);

    return () => {
      barra.removeEventListener('animationend', handleBarraAnimEnd);
      conteiner.removeEventListener('animationend', handleConteinirAnimEnd);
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
          <div className="carregamento__contador" ref={refBarra} />
          <div className="carregamento__barra" />
        </div>
      </div>
    </>
  );
}
