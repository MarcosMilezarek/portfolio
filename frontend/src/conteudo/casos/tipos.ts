import type { ItemVisual, Traduzido } from "@/lib/idioma";

export interface SecaoTexto {
  titulo: Traduzido<string>;
  paragrafos: Traduzido<string[]>;
  itens?: { rotulo: Traduzido<string>; texto: Traduzido<string> }[];
  subsecoes?: { rotulo: Traduzido<string>; paragrafos: Traduzido<string[]> }[];
}

export interface ItemGaleria {
  visual: ItemVisual;
  legenda: Traduzido<string>;
  moldura: "notebook" | "celular";
}

export interface Caso {
  slug: "teamup" | "inventario-patrimonial" | "gestao-de-gastos";
  nome: Traduzido<string>;
  rotulo: Traduzido<string>;
  resumo: Traduzido<string>;
  moldura: "notebook" | "celular";
  topo: ItemVisual;
  problema: SecaoTexto;
  construido: SecaoTexto;
  dificil: SecaoTexto;
  decisoes: SecaoTexto;
  galeria: ItemGaleria[];
  diagrama?: "arquitetura-teamup";
  stack: { grupo: Traduzido<string>; itens: string }[];
  repositorio?: { url: string };
  notaRepositorio?: Traduzido<string>;
  metadados: {
    titulo: Traduzido<string>;
    descricao: Traduzido<string>;
    imagemOg: string;
  };
}
