import type { Metadata } from "next";
import { montserrat, jetbrainsMono } from "@/app/fontes";
import { caminhoPublico } from "@/lib/idioma";
import { textosPaginaInicial } from "@/conteudo/metadados";
import "@/app/globals.css";

export const metadata: Metadata = {
  title: "404 - Página não encontrada | Marcos Milezarek",
};

export default function NotFound() {
  return (
    <html lang="pt-BR" className={`${montserrat.variable} ${jetbrainsMono.variable}`}>
      <body className="bg-fundo text-tinta" style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: "100vh", padding: "20px" }}>
        <main style={{ textAlign: "center" }}>
          <h1 style={{ fontSize: "48px", fontWeight: "500", marginBottom: "16px" }}>
            {textosPaginaInicial.naoEncontrada.titulo.pt}
          </h1>
          <p style={{ fontSize: "18px", marginBottom: "32px", color: "var(--cor-tinta-esmaecida)" }}>
            {textosPaginaInicial.naoEncontrada.descricao.pt}
          </p>
          <a href={caminhoPublico("/")} style={{ fontSize: "16px", textDecoration: "none", color: "var(--cor-acento)", marginRight: "16px" }}>
            {textosPaginaInicial.naoEncontrada.voltar.pt}
          </a>

          <div lang="en">
            <h2 style={{ fontSize: "48px", fontWeight: "500", marginBottom: "16px", marginTop: "64px" }}>
              {textosPaginaInicial.naoEncontrada.titulo.en}
            </h2>
            <p style={{ fontSize: "18px", marginBottom: "32px", color: "var(--cor-tinta-esmaecida)" }}>
              {textosPaginaInicial.naoEncontrada.descricao.en}
            </p>
            <a href={caminhoPublico("/en/")} style={{ fontSize: "16px", textDecoration: "none", color: "var(--cor-acento)", marginRight: "16px" }}>
              {textosPaginaInicial.naoEncontrada.voltar.en}
            </a>
          </div>
        </main>
      </body>
    </html>
  );
}
