import { Fragment } from "react";
import type { CSSProperties, ReactNode } from "react";
import type { Idioma } from "@/lib/idioma";
import { traduzir } from "@/lib/idioma";
import { secao, oQueVem } from "@/conteudo/inicio/o-que-vem";
import { HighlightedText } from "@/components/ui/highlighted-text";

// Espelham --dur-longa e --atraso-escalonado (globals.css): o destaque começa quando
// a revelação do item termina, sem disputar com ela.
const DUR_REVELACAO = 0.9;
const ATRASO_ESCALONADO = 0.08;
// Intervalo entre destaques da mesma frase.
const ATRASO_ENTRE_DESTAQUES = 0.12;

// Divide a frase pelos destaques (na ordem em que aparecem) e envolve cada um no destaque animado.
function marcarFrase(
  frase: string,
  destaques: readonly string[],
  indiceItem: number
): ReactNode[] {
  const achados = destaques
    .map((texto) => ({ texto, inicio: frase.indexOf(texto) }))
    .filter((d) => d.inicio >= 0)
    .sort((a, b) => a.inicio - b.inicio);

  const partes: ReactNode[] = [];
  let cursor = 0;
  achados.forEach(({ texto, inicio }, i) => {
    if (inicio < cursor) return;
    if (inicio > cursor) partes.push(frase.slice(cursor, inicio));
    partes.push(
      <HighlightedText
        key={`${inicio}-${texto}`}
        from="bottom"
        inView
        once
        delay={
          DUR_REVELACAO +
          indiceItem * ATRASO_ESCALONADO +
          i * ATRASO_ENTRE_DESTAQUES
        }
      >
        {texto}
      </HighlightedText>
    );
    cursor = inicio + texto.length;
  });
  if (cursor < frase.length) partes.push(frase.slice(cursor));
  return partes.map((parte, i) => <Fragment key={i}>{parte}</Fragment>);
}

interface OQueVemProps {
  idioma: Idioma;
}

export default function OQueVem({ idioma }: OQueVemProps) {

  return (
    <section
      id="o-que-vem"
      data-tom="escuro"
      className="tom-escuro bg-fundo text-tinta py-32 px-5 lg:px-16 min-h-screen"
      aria-labelledby="titulo-o-que-vem"
    >
      <div className="max-w-6xl mx-auto">
        {/* Título */}
        <h2
          id="titulo-o-que-vem"
          data-revelar
          className="t-display-m mb-16 text-tinta"
        >
          {traduzir(secao.titulo, idioma)}
        </h2>

        {/* Grade de itens */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {oQueVem.itens.map((item, index) => (
            <div
              key={index}
              data-revelar-item
              style={{ "--i": index } as CSSProperties}
              className="relative border-t border-linha pt-7 flex flex-col gap-4 before:absolute before:-top-px before:left-0 before:h-0.5 before:w-10 before:bg-acento-texto"
            >
              {/* Rótulo */}
              <p className="rotulo text-acento-texto">
                {traduzir(item.rotulo, idioma)}
              </p>

              {/* Frase */}
              <p className="t-corpo-l text-tinta">
                {marcarFrase(
                  traduzir(item.frase, idioma),
                  traduzir<readonly string[]>(item.destaques, idioma),
                  index
                )}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
