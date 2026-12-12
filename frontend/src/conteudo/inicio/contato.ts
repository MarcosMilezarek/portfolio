import type { ItemVisual, Traduzido } from "@/lib/idioma";

export const contato = {
  titulo: {
    pt: "Vamos conversar.",
    en: "Let's talk.",
  } as const satisfies Traduzido<string>,
  textosBotao: {
    escrever: {
      pt: "Escrever por e-mail",
      en: "Send an email",
    },
  } as const,
  curriculo: {
    arquivo: "/curriculo/Marcos-Milezarek-Curriculo.pdf",
    rotuloIndisponivel: {
      pt: "Currículo em PDF: em breve",
      en: "Resume PDF: coming soon",
    },
    rotuloDisponivel: {
      pt: "Currículo",
      en: "Resume",
    },
    detalhe: {
      pt: "PDF em português, sem telefone",
      en: "PDF in Portuguese, no phone number",
    },
  },
  foto: {
    reservado: true,
    rotulo: {
      pt: "Foto do Marcos: a enviar",
      en: "Photo of Marcos: to be sent",
    },
    detalhe: {
      pt: "Espaço reservado, formato retrato",
      en: "Reserved space, portrait format",
    },
  } as const satisfies ItemVisual,
};
