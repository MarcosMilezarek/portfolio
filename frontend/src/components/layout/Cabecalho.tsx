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
              className="inline-flex items-center justify-center h-11 w-11 font-mono text-xs font-medium uppercase tracking-widest"
              style={{
                color: 'var(--cab-tinta)',
                transition: `color var(--duracao-tom) var(--curva-tom)`,
              }}
              aria-current="page"
            >
              PT
            </span>
            <Link
              href={caminhoEquivalente(pathname, "en")}
              lang="en"
              hrefLang="en"
              className="inline-flex items-center justify-center h-11 w-11 font-mono text-xs font-medium uppercase tracking-widest hover:opacity-100"
              style={{
                color: 'var(--cab-tinta)',
                opacity: 0.6,
                transition: `color var(--duracao-tom) var(--curva-tom), opacity 200ms ease-out`,
              }}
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
              className="inline-flex items-center justify-center h-11 w-11 font-mono text-xs font-medium uppercase tracking-widest hover:opacity-100"
              style={{
                color: 'var(--cab-tinta)',
                opacity: 0.6,
                transition: `color var(--duracao-tom) var(--curva-tom), opacity 200ms ease-out`,
              }}
            >
              PT
            </Link>
            <span
              lang="en"
              className="inline-flex items-center justify-center h-11 w-11 font-mono text-xs font-medium uppercase tracking-widest"
              style={{
                color: 'var(--cab-tinta)',
                transition: `color var(--duracao-tom) var(--curva-tom)`,
              }}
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
        className="fixed top-0 left-0 right-0 h-16 z-40 flex items-center justify-between px-6 md:px-16"
        style={{
          backgroundColor: 'var(--cab-fundo)',
          borderColor: 'var(--cab-linha)',
          transition: `background-color var(--duracao-tom) var(--curva-tom), border-color var(--duracao-tom) var(--curva-tom), color var(--duracao-tom) var(--curva-tom)`,
        }}
      >
        <style jsx>{`
          header {
            border-bottom-width: 1px;
          }
        `}</style>
        {/* Logo MM */}
        <Link
          href={rotaDoIdioma(idioma, "/")}
          className="font-semibold text-xl leading-none h-11 flex items-center justify-center hover:opacity-80"
          style={{
            color: 'var(--cab-tinta)',
            transition: `color var(--duracao-tom) var(--curva-tom), opacity 200ms ease-out`,
          }}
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
          className="font-mono text-xs font-medium uppercase tracking-widest h-11 px-3 hidden md:flex items-center justify-center"
          style={{
            color: 'var(--cab-tinta)',
            borderColor: 'var(--cab-tinta)',
            borderWidth: '1px',
            transition: `color var(--duracao-tom) var(--curva-tom), background-color var(--duracao-tom) var(--curva-tom), border-color var(--duracao-tom) var(--curva-tom)`,
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = 'var(--cab-tinta)';
            e.currentTarget.style.color = 'var(--cab-fundo)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = 'transparent';
            e.currentTarget.style.color = 'var(--cab-tinta)';
          }}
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
          className="font-mono text-xs font-medium uppercase tracking-widest h-11 px-3 flex md:hidden items-center justify-center"
          style={{
            color: 'var(--cab-tinta)',
            borderColor: 'var(--cab-tinta)',
            borderWidth: '1px',
            transition: `color var(--duracao-tom) var(--curva-tom), background-color var(--duracao-tom) var(--curva-tom), border-color var(--duracao-tom) var(--curva-tom)`,
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = 'var(--cab-tinta)';
            e.currentTarget.style.color = 'var(--cab-fundo)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = 'transparent';
            e.currentTarget.style.color = 'var(--cab-tinta)';
          }}
        >
          {textos.menu}
        </button>

        {/* Right section: Alternador + Botão Vamos conversar */}
        <div className="flex items-center gap-4">
          <AlternadorIdioma idioma={idioma} />

          <Link
            href={rotaDoIdioma(idioma, "/#contato")}
            className="font-mono text-xs font-medium uppercase tracking-widest h-11 px-3 hidden lg:flex items-center justify-center"
            style={{
              color: 'var(--cab-tinta)',
              borderColor: 'var(--cab-tinta)',
              borderWidth: '1px',
              transition: `color var(--duracao-tom) var(--curva-tom), background-color var(--duracao-tom) var(--curva-tom), border-color var(--duracao-tom) var(--curva-tom)`,
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = 'var(--cab-tinta)';
              e.currentTarget.style.color = 'var(--cab-fundo)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent';
              e.currentTarget.style.color = 'var(--cab-tinta)';
            }}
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
