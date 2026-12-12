import type { ReactNode } from "react";

interface IconeProps {
  className?: string;
}

function Base({
  className,
  children,
}: IconeProps & { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      {children}
    </svg>
  );
}

// Suporte e infraestrutura: monitor com verificação
function IconeSuporte({ className }: IconeProps) {
  return (
    <Base className={className}>
      <rect x="3" y="4" width="18" height="12" rx="1" />
      <path d="M8 20h8M12 16v4" />
      <path d="M8.5 10l2.5 2.5 4.5-4.5" />
    </Base>
  );
}

// Sistemas internos: colchetes de código
function IconeSistemas({ className }: IconeProps) {
  return (
    <Base className={className}>
      <path d="M8 7l-5 5 5 5" />
      <path d="M16 7l5 5-5 5" />
      <path d="M13.5 5.5l-3 13" />
    </Base>
  );
}

// Automações: ciclo de duas setas
function IconeAutomacoes({ className }: IconeProps) {
  return (
    <Base className={className}>
      <path d="M20 12a8 8 0 0 0-14-5.3L4 9" />
      <path d="M4 4v5h5" />
      <path d="M4 12a8 8 0 0 0 14 5.3L20 15" />
      <path d="M20 20v-5h-5" />
    </Base>
  );
}

// Formação: capelo de formatura
function IconeFormacao({ className }: IconeProps) {
  return (
    <Base className={className}>
      <path d="M2 9l10-5 10 5-10 5z" />
      <path d="M6 11.5V16c0 1.5 2.7 3 6 3s6-1.5 6-3v-4.5" />
      <path d="M22 9v5" />
    </Base>
  );
}

// Na mesma ordem de `sobre.topicos`.
export const iconesSobre = [
  IconeSuporte,
  IconeSistemas,
  IconeAutomacoes,
  IconeFormacao,
];
