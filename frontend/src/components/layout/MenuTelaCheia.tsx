"use client";

import { useCallback, useEffect, useLayoutEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Idioma } from "@/lib/idioma";
import { rotaDoIdioma, caminhoEquivalente, traduzir } from "@/lib/idioma";
import { itens, contatos, textosCabecalho } from "@/conteudo/navegacao";
import { useMovimento } from "@/components/movimento/ProvedorMovimento";
import { useMovimentoReduzido, duracaoToken, curvaToken } from "@/lib/movimento";
import gsap from "gsap";

interface MenuTelaCheia {
  idioma: Idioma;
  aoFechar: () => void;
  botaoMenuRef?: React.RefObject<HTMLButtonElement | null>;
}

export function MenuTelaCheia({
  idioma,
  aoFechar,
  botaoMenuRef,
}: MenuTelaCheia) {
  const { pausarRolagem, retomarRolagem } = useMovimento();
  const reduzidoMotion = useMovimentoReduzido();
  const menuRef = useRef<HTMLDivElement>(null);
  const fundoRef = useRef<HTMLDivElement>(null);
  const painelRef = useRef<HTMLDivElement>(null);
  const fechandoRef = useRef(false);
  const botaoFecharRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const textos = textosCabecalho[idioma];

  // Efeito: Pausar rolagem, aplicar inert, configurar foco e animação
  useEffect(() => {
    // Pausar rolagem
    pausarRolagem();

    // Aplicar inert a #conteudo e ao rodapé
    const conteudo = document.getElementById("conteudo");
    const rodape = document.querySelector("footer");
    if (conteudo) conteudo.inert = true;
    if (rodape) (rodape as HTMLElement).inert = true;

    // Foco no botão Fechar
    botaoFecharRef.current?.focus();

    // Copiar ref para usar no cleanup
    const botaoMenu = botaoMenuRef?.current;

    // Cleanup
    return () => {
      // Remover inert
      if (conteudo) conteudo.inert = false;
      if (rodape) (rodape as HTMLElement).inert = false;
      // Retomar rolagem
      retomarRolagem();
      // Devolver foco ao botão MENU
      botaoMenu?.focus();
    };
  }, [pausarRolagem, retomarRolagem, botaoMenuRef]);

  // No desktop o painel desce do topo (translateY); no celular só aparece (opacity)
  const noDesktop = () => window.matchMedia("(min-width: 1024px)").matches;

  useLayoutEffect(() => {
    if (reduzidoMotion || !painelRef.current || !fundoRef.current) return;
    const duration = duracaoToken("--dur-media");
    const ease = curvaToken("--curva-movimento");
    const ctx = gsap.context(() => {
      gsap.fromTo(fundoRef.current, { opacity: 0 }, { opacity: 1, duration, ease });
      gsap.fromTo(
        painelRef.current,
        noDesktop() ? { yPercent: -100 } : { opacity: 0 },
        noDesktop() ? { yPercent: 0, duration, ease } : { opacity: 1, duration, ease }
      );
    });
    return () => ctx.revert();
  }, [reduzidoMotion]);

  // Saída animada; só depois o Cabecalho desmonta o menu
  const solicitarFechar = useCallback(() => {
    if (fechandoRef.current) return;
    fechandoRef.current = true;
    if (reduzidoMotion || !painelRef.current || !fundoRef.current) {
      aoFechar();
      return;
    }
    const duration = duracaoToken("--dur-media");
    const ease = curvaToken("--curva-movimento");
    gsap.to(fundoRef.current, { opacity: 0, duration, ease });
    gsap.to(
      painelRef.current,
      noDesktop()
        ? { yPercent: -100, duration, ease, onComplete: aoFechar }
        : { opacity: 0, duration, ease, onComplete: aoFechar }
    );
  }, [reduzidoMotion, aoFechar]);

  // Efeito: Prender Tab e Esc
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Esc fecha o menu
      if (e.key === "Escape") {
        solicitarFechar();
        return;
      }

      // Prender Tab no menu
      if (e.key === "Tab") {
        const focusableElements = menuRef.current?.querySelectorAll(
          'button, [href], [tabindex]:not([tabindex="-1"])'
        ) as NodeListOf<HTMLElement>;

        if (!focusableElements || focusableElements.length === 0) return;

        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];
        const activeElement = document.activeElement as HTMLElement;

        if (e.shiftKey) {
          // Shift+Tab
          if (activeElement === firstElement) {
            e.preventDefault();
            lastElement.focus();
          }
        } else {
          // Tab
          if (activeElement === lastElement) {
            e.preventDefault();
            firstElement.focus();
          }
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [solicitarFechar]);

  const handleItemClick = () => {
    solicitarFechar();
  };

  return (
    <div
      ref={menuRef}
      role="dialog"
      aria-modal="true"
      id="menu"
      aria-label={textos.menu}
      className="fixed inset-0 z-50"
    >
      {/* Fundo desfocado (só visível a partir de lg, onde o painel não cobre a tela) */}
      <div
        ref={fundoRef}
        aria-hidden="true"
        onClick={solicitarFechar}
        className="absolute inset-0 backdrop-blur-md bg-[color-mix(in_srgb,var(--cor-tinta)_20%,transparent)]" /* estimado */
      />
      <div
        ref={painelRef}
        className="relative h-full lg:h-auto lg:max-h-full bg-fundo flex flex-col overflow-y-auto tom-escuro"
      >
      {/* Barra Superior */}
      <div className="flex items-center justify-between px-5 md:px-16 h-14 md:h-16 border-b border-[var(--cor-linha)]">
        {/* Logo MM */}
        <Link
          href={rotaDoIdioma(idioma, "/")}
          className="font-semibold text-xl leading-none text-tinta h-11 flex items-center justify-center hover:opacity-80 transition-opacity"
          aria-label={textos.logoAcessivel}
          onClick={handleItemClick}
        >
          MM
        </Link>

        {/* Alternador PT/EN + Botão Fechar */}
        <div className="flex items-center gap-4">
          {/* Alternador */}
          <nav aria-label={idioma === "pt" ? "Mudar idioma" : "Change language"}>
            <div className="flex gap-2">
              {idioma === "pt" ? (
                <>
                  <span
                    lang="pt-BR"
                    className="inline-flex items-center justify-center h-11 w-11 font-mono text-xs font-medium text-[var(--cor-tinta)] uppercase tracking-widest"
                    aria-current="page"
                  >
                    PT
                  </span>
                  <Link
                    href={caminhoEquivalente(pathname, "en")}
                    lang="en"
                    hrefLang="en"
                    className="inline-flex items-center justify-center h-11 w-11 font-mono text-xs font-medium text-[var(--cor-tinta-esmaecida)] uppercase tracking-widest transition-colors hover:text-[var(--cor-tinta)]"
                    onClick={handleItemClick}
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
                    className="inline-flex items-center justify-center h-11 w-11 font-mono text-xs font-medium text-[var(--cor-tinta-esmaecida)] uppercase tracking-widest transition-colors hover:text-[var(--cor-tinta)]"
                    onClick={handleItemClick}
                  >
                    PT
                  </Link>
                  <span
                    lang="en"
                    className="inline-flex items-center justify-center h-11 w-11 font-mono text-xs font-medium text-[var(--cor-tinta)] uppercase tracking-widest"
                    aria-current="page"
                  >
                    EN
                  </span>
                </>
              )}
            </div>
          </nav>

          {/* Botão Fechar */}
          <button
            ref={botaoFecharRef}
            onClick={solicitarFechar}
            className="font-mono text-xs font-medium text-tinta uppercase tracking-widest h-11 px-3 border border-tinta transition-colors hover:bg-tinta hover:text-fundo flex items-center justify-center gap-2"
            aria-label={textos.fechar}
          >
            {textos.fechar}
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <line
                x1="2"
                y1="2"
                x2="14"
                y2="14"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <line
                x1="14"
                y1="2"
                x2="2"
                y2="14"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Conteúdo */}
      <div className="flex flex-col md:flex-row gap-24 px-5 md:px-16 pb-16 flex-1">
        {/* Navegação */}
        <nav className="flex-1">
          <ul className="flex flex-col gap-0">
            {itens.map((item) => (
              <li key={item.id}>
                <Link
                  href={rotaDoIdioma(idioma, `/#${item.ancora}`)}
                  onClick={handleItemClick}
                  className="block border-b border-linha py-4 t-display-l text-tinta transition-opacity hover:opacity-70"
                >
                  {traduzir(item.rotulo, idioma)}
                  <svg
                    width="32"
                    height="32"
                    viewBox="0 0 32 32"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="inline-block ml-4"
                  >
                    <path
                      d="M12 24L20 16L12 8"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Contatos */}
        <div className="flex flex-col gap-8">
          {contatos.map((contato) => (
            <a
              key={contato.id}
              href={contato.href}
              target={contato.externo ? "_blank" : undefined}
              rel={contato.externo ? "noopener noreferrer" : undefined}
              className="border-b border-linha pb-3 transition-opacity hover:opacity-70"
            >
              <div className="font-mono text-xs font-medium text-esmaecida uppercase tracking-widest mb-1">
                {contato.rotulo}
              </div>
              <div className="text-lg text-tinta">
                {contato.textoVisivel}
              </div>
            </a>
          ))}

          {/* Disponível para vagas e freelas */}
          <div className="flex items-center gap-2 pt-6">
            <div className="w-3 h-3 bg-acento rounded-sm flex-shrink-0" />
            <span className="text-lg text-tinta">
              {textos.disponivel}
            </span>
          </div>
        </div>
      </div>
      </div>
    </div>
  );
}
