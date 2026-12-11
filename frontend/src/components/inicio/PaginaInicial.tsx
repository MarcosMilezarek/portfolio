import type { Idioma } from "@/lib/idioma";
import Hero from "./Hero";
import Sobre from "./Sobre";
import Projetos from "./Projetos";
import ComoTrabalho from "./ComoTrabalho";
import OQueVem from "./OQueVem";
import Trajetoria from "./Trajetoria";
import Perguntas from "./Perguntas";
import Contato from "./Contato";
import { TomDaRolagem } from "@/components/movimento/TomDaRolagem";

interface PaginaInicialProps {
  idioma: Idioma;
}

export default function PaginaInicial({ idioma }: PaginaInicialProps) {
  return (
    <main id="conteudo">
      <Hero idioma={idioma} />
      <Sobre idioma={idioma} />
      <Projetos idioma={idioma} />
      <ComoTrabalho idioma={idioma} />
      <OQueVem idioma={idioma} />
      <Trajetoria idioma={idioma} />
      <Perguntas idioma={idioma} />
      <Contato idioma={idioma} />
      <TomDaRolagem />
    </main>
  );
}
