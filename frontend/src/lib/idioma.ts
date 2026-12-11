export type Idioma = "pt" | "en";

export type Traduzido<T> = {
  pt: T;
  en: T;
};

export const IDIOMAS = ["pt", "en"] as const;
export const IDIOMA_PADRAO: Idioma = "pt";

export function traduzir<T>(valor: Traduzido<T>, idioma: Idioma): T {
  return valor[idioma];
}

export function langHtml(idioma: Idioma): string {
  return idioma === "pt" ? "pt-BR" : "en";
}

export function rotaDoIdioma(idioma: Idioma, caminho: string): string {
  if (idioma === "pt") {
    return caminho;
  }
  return `/en${caminho}`;
}

export function idiomaDoCaminho(pathname: string): Idioma {
  if (pathname.startsWith("/en")) {
    return "en";
  }
  return "pt";
}

export function caminhoEquivalente(pathname: string, destino: Idioma): string {
  const temBasePath = pathname.startsWith("/portfolio");
  const caminhoSemBase = temBasePath
    ? pathname.replace(/^\/portfolio/, "")
    : pathname;

  if (destino === "pt") {
    const semEn = caminhoSemBase.replace(/^\/en/, "");
    return semEn || "/";
  }

  if (caminhoSemBase.startsWith("/en")) {
    return caminhoSemBase;
  }

  return `/en${caminhoSemBase}`;
}

export function caminhoPublico(caminho: string): string {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
  return `${basePath}${caminho}`;
}

export type ImagemArquivo = {
  arquivo: string;
  largura: number;
  altura: number;
  alt: Traduzido<string>;
};

export type ImagemReservada = {
  reservado: true;
  rotulo: Traduzido<string>;
  detalhe?: Traduzido<string>;
};

export type ItemVisual = ImagemArquivo | ImagemReservada;
