import type { Traduzido } from "@/lib/idioma";
import type { Caso } from "./tipos";
import { teamup } from "./teamup";
import { inventarioPatrimonial } from "./inventario-patrimonial";
import { gestaoDeGastos } from "./gestao-de-gastos";

export const casos: Caso[] = [teamup, inventarioPatrimonial, gestaoDeGastos];

export const slugs: string[] = casos.map((caso) => caso.slug);

export function buscarCaso(slug: string): Caso | undefined {
  return casos.find((caso) => caso.slug === slug);
}

export const textosCaso: Traduzido<{
  voltar: string;
  galeria: string;
  arquitetura: string;
  stack: string;
  repositorio: string;
  verNoGithub: string;
}> = {
  pt: {
    voltar: "Voltar aos projetos",
    galeria: "Galeria",
    arquitetura: "Arquitetura",
    stack: "Stack",
    repositorio: "Repositório",
    verNoGithub: "Ver no GitHub",
  },
  en: {
    voltar: "Back to projects",
    galeria: "Gallery",
    arquitetura: "Architecture",
    stack: "Stack",
    repositorio: "Repository",
    verNoGithub: "View on GitHub",
  },
};
