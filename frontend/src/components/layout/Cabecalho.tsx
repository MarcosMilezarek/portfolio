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

export function AlternadorIdioma({ idioma, rodape = false }: { idioma: Idioma; rodape?: boolean }) {
  const pathname = usePathname();
  const corVariavel = rodape ? 'var(--cor-tinta)' : 'var(--cab-tinta)';

  return (
    <nav aria-label={idioma === "pt" ? "Mudar idioma" : "Change language"}>
      <div className="flex gap-2">
        {idioma === "pt" ? (
          <>
            <span
              lang="pt-BR"
              className="inline-flex items-center justify-center h-11 w-11 font-mono text-xs font-medium uppercase tracking-widest"
              style={{
                color: corVariavel,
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
                color: corVariavel,
                opacity: 0.6,
                transition: `color var(--duracao-tom) var(--curva-tom), opacity var(--dur-curta) var(--curva-movimento)`,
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
                color: corVariavel,
                opacity: 0.6,
                transition: `color var(--duracao-tom) var(--curva-tom), opacity var(--dur-curta) var(--curva-movimento)`,
              }}
            >
              PT
            </Link>
            <span
              lang="en"
              className="inline-flex items-center justify-center h-11 w-11 font-mono text-xs font-medium uppercase tracking-widest"
              style={{
                color: corVariavel,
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
        className="fixed top-0 left-0 right-0 h-14 md:h-16 z-40 flex items-center justify-between px-5 md:px-16 border-b border-[var(--cab-barra-linha)]"
        style={{
          backgroundColor: 'var(--cab-barra)',
          transition: `background-color var(--duracao-tom) var(--curva-tom), border-color var(--duracao-tom) var(--curva-tom), color var(--duracao-tom) var(--curva-tom)`,
        }}
      >
        {/* Logo MM */}
        <Link
          href={rotaDoIdioma(idioma, "/")}
          className="font-semibold text-xl leading-none h-11 flex items-center justify-center hover:opacity-80"
          style={{
            color: 'var(--cab-tinta)',
            transition: `color var(--duracao-tom) var(--curva-tom), opacity var(--dur-curta) var(--curva-movimento)`,
          }}
          aria-label={textos.logoAcessivel}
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
          className="font-mono text-xs font-medium uppercase tracking-widest h-11 px-3 flex items-center justify-center gap-2 border border-[var(--cab-tinta)]"
          style={{
            color: 'var(--cab-tinta)',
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
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            aria-hidden="true"
            className="hidden md:block"
          >
            <line x1="2" y1="5" x2="14" y2="5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <line x1="2" y1="11" x2="14" y2="11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>

        {/* Right section: Alternador + Botão Vamos conversar */}
        <div className="flex items-center gap-2 md:gap-4">
          <AlternadorIdioma idioma={idioma} />

          <Link
            href={rotaDoIdioma(idioma, "/#contato")}
            className="font-mono text-xs font-medium uppercase tracking-widest h-11 px-3 flex items-center justify-center border border-[var(--cab-tinta)]"
            style={{
              color: 'var(--cab-tinta)',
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
