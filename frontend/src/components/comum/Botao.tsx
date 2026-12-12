"use client";

import Link from "next/link";
import { ReactNode } from "react";

type BotaoProps = {
  variante?: "principal" | "secundario";
  tamanho?: "padrao" | "compacto";
  quadrado?: boolean;
  href?: string;
  externo?: boolean;
  download?: boolean | string;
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

  const trocaDeLado = quadrado && variante === "principal";
  const trocaClasses = trocaDeLado ? "group relative" : "";

  const combinedClassName = `${baseClasses} ${trocaClasses} ${heightClass} ${paddingClass} ${variantClasses} ${className}`;

  const conteudo = trocaDeLado ? (
    <>
      <span className="[transition:transform_var(--dur-media)_var(--curva-movimento)] group-hover:translate-x-7 group-focus-visible:translate-x-7">
        {children}
      </span>
      <span aria-hidden="true" className="w-5 h-5" />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-6 right-6 flex items-center justify-end [transition:transform_var(--dur-media)_var(--curva-movimento)] group-hover:-translate-x-[calc(100%-1.25rem)] group-focus-visible:-translate-x-[calc(100%-1.25rem)]"
      >
        <QuadradoSvg />
      </span>
    </>
  ) : (
    <>
      {children}
      {quadrado && <QuadradoSvg />}
    </>
  );

  if (isInternal) {
    return (
      <Link href={href} className={combinedClassName} aria-label={ariaLabel}>
        {conteudo}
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
        {conteudo}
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
      {conteudo}
    </button>
  );
}
