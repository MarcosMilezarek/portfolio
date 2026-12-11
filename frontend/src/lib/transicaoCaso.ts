'use client';

export const VALIDADE_MS = 10000;

export interface RetanguloPrint {
  x: number;
  y: number;
  largura: number;
  altura: number;
}

interface DadosTransicao {
  slug: string;
  retangulo: RetanguloPrint;
  larguraJanela: number;
  alturaJanela: number;
  criadoEm: number;
}

const CHAVE = 'mm:transicao-caso';

export function guardarRetangulo(slug: string, elemento: Element): void {
  try {
    const rect = elemento.getBoundingClientRect();
    const dados: DadosTransicao = {
      slug,
      retangulo: {
        x: rect.x,
        y: rect.y,
        largura: rect.width,
        altura: rect.height,
      },
      larguraJanela: window.innerWidth,
      alturaJanela: window.innerHeight,
      criadoEm: Date.now(),
    };
    sessionStorage.setItem(CHAVE, JSON.stringify(dados));
  } catch {
    // sessionStorage indisponível (modo restrito)
  }
}

export function lerRetangulo(slug: string): RetanguloPrint | null {
  try {
    const json = sessionStorage.getItem(CHAVE);
    if (!json) return null;

    const dados: DadosTransicao = JSON.parse(json);
    sessionStorage.removeItem(CHAVE);

    // Verifica condições
    if (dados.slug !== slug) return null;
    if (Date.now() - dados.criadoEm > VALIDADE_MS) return null;
    if (Math.abs(dados.larguraJanela - window.innerWidth) > 1) return null;
    if (Math.abs(dados.alturaJanela - window.innerHeight) > 1) return null;
    if (dados.retangulo.largura === 0 || dados.retangulo.altura === 0) return null;

    return dados.retangulo;
  } catch {
    // sessionStorage indisponível ou JSON inválido
    return null;
  }
}

export function limparRetangulo(): void {
  try {
    sessionStorage.removeItem(CHAVE);
  } catch {
    // sessionStorage indisponível
  }
}
