"use client";

// Adaptado de https://spell.sh/r/highlighted-text.json
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { usePodeAnimar } from "@/lib/movimento";

type From = "left" | "right" | "top" | "bottom";

interface HighlightedTextProps {
  children: React.ReactNode;
  className?: string;
  from?: From;
  delay?: number;
  inView?: boolean;
  once?: boolean;
}

const fromVariants = {
  left: {
    hidden: { x: "-100%" },
    visible: { x: "0%" },
  },
  right: {
    hidden: { x: "100%" },
    visible: { x: "0%" },
  },
  top: {
    hidden: { y: "-100%" },
    visible: { y: "0%" },
  },
  bottom: {
    hidden: { y: "100%" },
    visible: { y: "0%" },
  },
};

// A barra e a cópia do texto sobre ela correm em sentidos opostos com a mesma mola:
// o texto escuro só aparece dentro da barra e o texto claro só fora dela. Assim a palavra
// fica legível antes, durante e depois da passagem, sem depender de mistura de cores.
const contraVariants = {
  left: {
    hidden: { x: "100%" },
    visible: { x: "0%" },
  },
  right: {
    hidden: { x: "-100%" },
    visible: { x: "0%" },
  },
  top: {
    hidden: { y: "100%" },
    visible: { y: "0%" },
  },
  bottom: {
    hidden: { y: "-100%" },
    visible: { y: "0%" },
  },
};

const PADDING = "pl-[0.15em] pr-[0.18em]";

export function HighlightedText({
  children,
  className,
  from = "bottom",
  delay = 0,
  inView = false,
  once = true,
}: HighlightedTextProps) {
  const podeAnimar = usePodeAnimar();

  // Sem JS ou com movimento reduzido: estado final parado, com a barra.
  if (!podeAnimar) {
    return (
      <span
        className={cn(
          "inline-flex align-baseline bg-acento text-sobre-acento",
          PADDING,
          className,
        )}
      >
        {children}
      </span>
    );
  }

  const transition = {
    type: "spring" as const,
    damping: 30,
    stiffness: 300,
    delay,
  };

  return (
    <motion.span
      className={cn(
        "relative inline-flex overflow-hidden align-baseline",
        PADDING,
        className,
      )}
      initial="hidden"
      whileInView={inView ? "visible" : undefined}
      animate={inView ? undefined : "visible"}
      // Mesma margem inferior da revelação dos itens, para disparar junto com ela.
      viewport={{ once, margin: "0px 0px -10% 0px" }}
    >
      {/* Texto lido por leitor de tela, na cor normal */}
      <span className="relative">{children}</span>

      {/* Barra de acento com a cópia do texto em cor de contraste, só visual */}
      <motion.span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 select-none overflow-hidden bg-acento"
        variants={fromVariants[from]}
        transition={transition}
      >
        <motion.span
          className={cn(
            "absolute inset-0 inline-flex text-sobre-acento",
            PADDING,
          )}
          variants={contraVariants[from]}
          transition={transition}
        >
          {children}
        </motion.span>
      </motion.span>
    </motion.span>
  );
}

export default HighlightedText;
