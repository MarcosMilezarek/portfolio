import type { Idioma } from "@/lib/idioma";

interface PaginaInicialProps {
  idioma: Idioma;
}

export default function PaginaInicial({ idioma }: PaginaInicialProps) {
  return <main id="conteudo" />;
}
