import { useEffect, useRef, useState } from "react";
import { useMovimentoReduzido } from "@/lib/movimento";

export function useProjetoEmFoco(quantidade: number): {
  emFoco: number;
  registrar: (i: number) => (el: HTMLElement | null) => void;
} {
  const [emFoco, setEmFoco] = useState(0);
  const observerRef = useRef<IntersectionObserver | null>(null);
  const elementosRef = useRef<(HTMLElement | null)[]>(new Array(quantidade));
  const movimentoReduzido = useMovimentoReduzido();

  useEffect(() => {
    if (movimentoReduzido) {
      return;
    }

    const handleIntersection = (entries: IntersectionObserverEntry[]) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          const elemento = entry.target as HTMLElement;
          const indice = elementosRef.current.indexOf(elemento);
          if (indice !== -1) {
            setEmFoco(indice);
            return;
          }
        }
      }
    };

    const opcoes = {
      rootMargin: "-50% 0px -50% 0px",
    };

    observerRef.current = new IntersectionObserver(
      handleIntersection,
      opcoes
    );

    elementosRef.current.forEach((el) => {
      if (el) {
        observerRef.current?.observe(el);
      }
    });

    return () => {
      observerRef.current?.disconnect();
      observerRef.current = null;
    };
  }, [movimentoReduzido]);

  const registrar = (i: number) => (el: HTMLElement | null) => {
    elementosRef.current[i] = el;
  };

  return { emFoco, registrar };
}
