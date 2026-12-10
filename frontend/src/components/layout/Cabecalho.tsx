"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Idioma } from "@/lib/idioma";
import { rotaDoIdioma, caminhoEquivalente } from "@/lib/idioma";
import { textosCabecalho } from "@/conteudo/navegacao";

interface CabecalhoProps {
  idioma: Idioma;
  onMenuAbrir?: () => void;
  onMenuFechar?: () => void;
}

export function AlternadorIdioma({ idioma }: { idioma: Idioma }) {
  const pathname = usePathname();

  return (
    <nav aria-label={idioma === "pt" ? "Mudar idioma" : "Change language"}>
      <div className="flex gap-2">
        {idioma === "pt" ? (
          <>
            <span
              lang="pt-BR"
              className="inline-flex items-center justify-center h-11 w-11 font-mono text-xs font-medium text-[var(--cab-tinta)] uppercase tracking-widest"
              aria-current="page"
            >
              PT
            </span>
            <Link
              href={caminhoEquivalente(pathname, "en")}
              lang="en"
              hrefLang="en"
              className="inline-flex items-center justify-center h-11 w-11 font-mono text-xs font-medium text-[var(--cab-tinta)] opacity-60 uppercase tracking-widest transition-colors hover:opacity-100"
            >
              EN
            </Link>
          </>
        ) : (
          <>
            <Link
              href={caminhoEquivalente(pathname, "pt")}
              lang="pt-BR"
              hrefLang="pt"
              className="inline-flex items-center justify-center h-11 w-11 font-mono text-xs font-medium text-[var(--cab-tinta)] opacity-60 uppercase tracking-widest transition-colors hover:opacity-100"
            >
              PT
            </Link>
            <span
              lang="en"
              className="inline-flex items-center justify-center h-11 w-11 font-mono text-xs font-medium text-[var(--cab-tinta)] uppercase tracking-widest"
              aria-current="page"
            >
              EN
            </span>
          </>
        )}
      </div>
    </nav>
  );
}

export default function Cabecalho({
  idioma,
  onMenuAbrir,
  onMenuFechar,
}: CabecalhoProps) {
  const [menuAberto, setMenuAberto] = useState(false);
  const botaoMenuRef = useRef<HTMLButtonElement>(null);

  const handleAbrirMenu = () => {
    setMenuAberto(true);
    onMenuAbrir?.();
  };

  const handleFecharMenu = () => {
    setMenuAberto(false);
    onMenuFechar?.();
    botaoMenuRef.current?.focus();
  };

  const textos = textosCabecalho[idioma];

  return (
    <>
      <header
        data-cabecalho
        className="fixed top-0 left-0 right-0 h-16 bg-[var(--cab-fundo)] border-b border-[var(--cab-linha)] z-40 flex items-center justify-between px-6 md:px-16"
      >
        {/* Logo MM */}
        <Link
          href={rotaDoIdioma(idioma, "/")}
          className="font-semibold text-xl leading-none text-[var(--cab-tinta)] h-11 flex items-center justify-center hover:opacity-80 transition-opacity"
          aria-label="Marcos Milezarek - Ir para a página inicial"
        >
          MM
        </Link>

        {/* Menu Button */}
        <button
          ref={botaoMenuRef}
          onClick={handleAbrirMenu}
          aria-expanded={menuAberto}
          aria-controls="menu"
          aria-haspopup="dialog"
          className="font-mono text-xs font-medium text-[var(--cab-tinta)] uppercase tracking-widest h-11 px-3 border border-[var(--cab-tinta)] transition-colors hover:bg-[var(--cab-tinta)] hover:text-[var(--cab-fundo)] hidden md:flex items-center justify-center"
        >
          {textos.menu}
        </button>

        {/* Mobile Menu Button */}
        <button
          ref={botaoMenuRef}
          onClick={handleAbrirMenu}
          aria-expanded={menuAberto}
          aria-controls="menu"
          aria-haspopup="dialog"
          className="font-mono text-xs font-medium text-[var(--cab-tinta)] uppercase tracking-widest h-11 px-3 border border-[var(--cab-tinta)] transition-colors hover:bg-[var(--cab-tinta)] hover:text-[var(--cab-fundo)] flex md:hidden items-center justify-center"
        >
          {textos.menu}
        </button>

        {/* Right section: Alternador + Botão Vamos conversar */}
        <div className="flex items-center gap-4">
          <AlternadorIdioma idioma={idioma} />

          <Link
            href={rotaDoIdioma(idioma, "/#contato")}
            className="font-mono text-xs font-medium text-[var(--cab-tinta)] uppercase tracking-widest h-11 px-3 border border-[var(--cab-tinta)] transition-colors hover:bg-[var(--cab-tinta)] hover:text-[var(--cab-fundo)] hidden lg:flex items-center justify-center"
          >
            {textos.vamosCconversar}
          </Link>
        </div>
      </header>

      {/* Menu aberto fica em outro componente, importado aqui */}
      {menuAberto && (
        <MenuTelaCheia
          idioma={idioma}
          aoFechar={handleFecharMenu}
          botaoMenuRef={botaoMenuRef}
        />
      )}
    </>
  );
}

// Importar MenuTelaCheia
import { MenuTelaCheia } from "./MenuTelaCheia";
