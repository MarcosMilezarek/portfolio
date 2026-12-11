"use client";

import Link from "next/link";
import { ReactNode } from "react";

type BotaoProps = {
  variante?: "principal" | "secundario";
  tamanho?: "padrao" | "compacto";
  quadrado?: boolean;
  href?: string;
  externo?: boolean;
  download?: boolean;
  onClick?: () => void;
  children?: ReactNode;
  className?: string;
  "aria-label"?: string;
};

function QuadradoSvg() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ display: "flex", alignItems: "center", justifyContent: "center" }}
    >
      <line x1="10" y1="2" x2="10" y2="18" stroke="currentColor" strokeWidth="2" />
      <line x1="2" y1="10" x2="18" y2="10" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

export function Botao({
  variante = "principal",
  tamanho = "padrao",
  quadrado = variante === "principal",
  href,
  externo = href
    ? href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("wa.me") || href.startsWith("/portfolio/")
    : false,
  download = false,
  onClick,
  children,
  className = "",
  "aria-label": ariaLabel,
}: BotaoProps) {
  const isInternal = href && !externo && !download;
  const isExternal = href && (externo || download);

  const baseClasses = "inline-flex items-center justify-center gap-2 font-medium rounded-none transition-colors";

  const heightClass = tamanho === "compacto" ? "h-11" : "h-12";
  const paddingClass = "px-6";

  const variantClasses =
    variante === "principal"
      ? "bg-acento text-sobre-acento"
      : "border border-tinta text-tinta bg-transparent";

  const combinedClassName = `${baseClasses} ${heightClass} ${paddingClass} ${variantClasses} ${className}`;

  if (isInternal) {
    return (
      <Link href={href} className={combinedClassName} aria-label={ariaLabel}>
        {children}
        {quadrado && <QuadradoSvg />}
      </Link>
    );
  }

  if (isExternal) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={combinedClassName}
        download={download}
        aria-label={ariaLabel}
      >
        {children}
        {quadrado && <QuadradoSvg />}
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className={combinedClassName}
      aria-label={ariaLabel}
    >
      {children}
      {quadrado && <QuadradoSvg />}
    </button>
  );
}
