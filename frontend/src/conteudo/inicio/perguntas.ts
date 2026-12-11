import type { Traduzido } from "@/lib/idioma";

export interface Pergunta {
  titulo: Traduzido<string>;
  resposta: Traduzido<string>;
}

export const secao = {
  titulo: {
    pt: "Perguntas",
    en: "Questions",
  },
};

export const perguntas: Pergunta[] = [
  {
    titulo: {
      pt: "Que vaga você procura?",
      en: "What kind of role are you looking for?",
    } as Traduzido<string>,
    resposta: {
      pt: "Java júnior, back-end ou full-stack.",
      en: "Junior Java, back-end or full-stack.",
    } as Traduzido<string>,
  },
  {
    titulo: {
      pt: "Você trabalha remoto?",
      en: "Do you work remotely?",
    } as Traduzido<string>,
    resposta: {
      pt: "Sim. Trabalho remoto, híbrido ou presencial; estou em Erechim (RS) e disposto a me mudar.",
      en: "Yes. I work remotely, hybrid or on-site; I'm based in Erechim, Brazil, and open to relocating.",
    } as Traduzido<string>,
  },
  {
    titulo: {
      pt: "Aceita trabalhos como freelancer?",
      en: "Do you take freelance work?",
    } as Traduzido<string>,
    resposta: {
      pt: "Sim, aceito freela.",
      en: "Yes, I do.",
    } as Traduzido<string>,
  },
  {
    titulo: {
      pt: "Por que o Inventário Patrimonial não tem link?",
      en: "Why does Asset Inventory have no link?",
    } as Traduzido<string>,
    resposta: {
      pt: "O repositório é privado, por ser sistema interno de empregador.",
      en: "The repository is private because it is an internal system owned by an employer.",
    } as Traduzido<string>,
  },
  {
    titulo: {
      pt: "Quais idiomas você fala?",
      en: "Which languages do you speak?",
    } as Traduzido<string>,
    resposta: {
      pt: "Português nativo, inglês intermediário.",
      en: "Native Portuguese, intermediate English.",
    } as Traduzido<string>,
  },
];
