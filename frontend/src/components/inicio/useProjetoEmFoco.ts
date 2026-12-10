import { useEffect, useRef, useState } from "react";

export function useProjetoEmFoco(quantidade: number): {
  emFoco: number;
  registrar: (i: number) => (el: HTMLElement | null) => void;
} {
  const [emFoco, setEmFoco] = useState(0);
  const observerRef = useRef<IntersectionObserver | null>(null);
  const elementosRef = useRef<(HTMLElement | null)[]>(new Array(quantidade));

  useEffect(() => {
    const handleIntersection = (entries: IntersectionObserverEntry[]) => {
      let novoFoco = emFoco;

      for (const entry of entries) {
        if (entry.isIntersecting) {
          const elemento = entry.target as HTMLElement;
          const indice = elementosRef.current.indexOf(elemento);
          if (indice !== -1) {
            novoFoco = indice;
          }
        }
      }

      setEmFoco(novoFoco);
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
    };
  }, [emFoco]);

  const registrar = (i: number) => (el: HTMLElement | null) => {
    elementosRef.current[i] = el;
  };

  return { emFoco, registrar };
}
