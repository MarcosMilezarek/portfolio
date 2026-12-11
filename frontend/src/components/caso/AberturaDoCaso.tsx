"use client";

import { useLayoutEffect, useRef } from "react";
import type { ReactNode } from "react";
import gsap from "gsap";
import { useMovimento } from "@/components/movimento/ProvedorMovimento";
import { movimentoReduzido, duracaoToken, curvaToken } from "@/lib/movimento";
import { lerRetangulo, type RetanguloPrint } from "@/lib/transicaoCaso";

interface AberturaDoCasoProps {
  slug: string;
  children: ReactNode;
}

export default function AberturaDoCaso({ slug, children }: AberturaDoCasoProps) {
  const raiz = useRef<HTMLDivElement>(null);
  // undefined: ainda não lido; null: sem registro. A leitura consome o registro,
  // então a segunda execução do efeito (desenvolvimento) reaproveita o valor guardado.
  const origem = useRef<RetanguloPrint | null | undefined>(undefined);
  const { pausarRolagem, retomarRolagem, irAoTopo } = useMovimento();

  useLayoutEffect(() => {
    if (origem.current === undefined) {
      origem.current = lerRetangulo(slug);
    }
    const retangulo = origem.current;
    const elemento = raiz.current;
    if (!retangulo || !elemento || movimentoReduzido()) return;

    const alvo = elemento.querySelector<HTMLElement>("[data-print-alvo]");
    if (!alvo) return;
    const resto = elemento.querySelectorAll("[data-abertura-resto]");

    // A rolagem vai ao topo antes de medir: o destino é medido no estado final.
    irAoTopo();
    const destino = alvo.getBoundingClientRect();
    if (destino.width === 0 || destino.height === 0) return;

    pausarRolagem();

    const contexto = gsap.context(() => {
      gsap.set(alvo, {
        transformOrigin: "0 0",
        x: retangulo.x - destino.left,
        y: retangulo.y - destino.top,
        scaleX: retangulo.largura / destino.width,
        scaleY: retangulo.altura / destino.height,
        zIndex: 30,
      });
      gsap.set(resto, { opacity: 0 });

      gsap.to(alvo, {
        x: 0,
        y: 0,
        scaleX: 1,
        scaleY: 1,
        duration: duracaoToken("--dur-longa"),
        ease: curvaToken("--curva-movimento"),
        clearProps: "transform,transformOrigin,zIndex",
        onComplete: retomarRolagem,
      });
      gsap.to(resto, {
        opacity: 1,
        duration: duracaoToken("--dur-media"),
        delay: duracaoToken("--dur-media") * 0.7,
        clearProps: "opacity",
      });
    }, elemento);

    return () => {
      contexto.revert();
      retomarRolagem();
    };
    // as funções do contexto mudam a cada render do provedor; o efeito roda uma vez por página
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug]);

  return <div ref={raiz}>{children}</div>;
}
