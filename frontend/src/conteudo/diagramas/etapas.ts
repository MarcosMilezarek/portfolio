import type { Traduzido } from "@/lib/idioma";

export const etapas = {
  // Etapa 01: Casos de uso
  casosDeUso: {
    titulo: {
      pt: "Casos de uso do TeamUp",
      en: "TeamUp use cases",
    } as Traduzido<string>,

    legenda: {
      pt: "Casos de uso do TeamUp",
      en: "TeamUp use cases",
    } as Traduzido<string>,

    descricao: {
      pt: "Diagrama de casos de uso do TeamUp: o Candidato faz login, cadastra currículo, visualiza vagas, acompanha o processo, envia documentos e se candidata a uma vaga; o RH faz login, gerencia vagas, visualiza inscritos, atualiza o andamento e pede a triagem assistida por IA, que a candidatura inclui; o sistema de IA participa da triagem.",
      en: "Use case diagram of TeamUp: the Candidate logs in, registers a résumé, views openings, tracks the process, sends documents and applies to an opening; HR logs in, manages openings, views applicants, updates progress and requests the AI-assisted screening, which an application includes; the AI system takes part in the screening.",
    } as Traduzido<string>,

    rotulos: {
      tituloGeral: {
        pt: "SISTEMA DE GERENCIAMENTO DE VAGAS",
        en: "JOB MANAGEMENT SYSTEM",
      } as Traduzido<string>,

      candidato: {
        pt: "Candidato",
        en: "Candidate",
      } as Traduzido<string>,

      rh: {
        pt: "RH",
        en: "HR",
      } as Traduzido<string>,

      sistemaDeIA: {
        pt: "Sistema de IA",
        en: "AI system",
      } as Traduzido<string>,

      realizarLogin: {
        pt: "Realizar login",
        en: "Log in",
      } as Traduzido<string>,

      cadastrarCurriculo: {
        pt: "Cadastrar currículo",
        en: "Register résumé",
      } as Traduzido<string>,

      visualizarVagas: {
        pt: "Visualizar vagas",
        en: "View openings",
      } as Traduzido<string>,

      acompanharProcesso: {
        pt: "Acompanhar processo",
        en: "Track process",
      } as Traduzido<string>,

      enviarDocumentos: {
        pt: "Enviar documentos",
        en: "Send documents",
      } as Traduzido<string>,

      candidatarSeVaga: {
        pt: "Candidatar-se a vaga",
        en: "Apply to an opening",
      } as Traduzido<string>,

      triagemAssistidaPorIA: {
        pt: "Triagem assistida por IA",
        en: "AI-assisted screening",
      } as Traduzido<string>,

      gerenciarVagas: {
        pt: "Gerenciar vagas",
        en: "Manage openings",
      } as Traduzido<string>,

      visualizarInscritos: {
        pt: "Visualizar inscritos",
        en: "View applicants",
      } as Traduzido<string>,

      atualizarAndamento: {
        pt: "Atualizar andamento",
        en: "Update progress",
      } as Traduzido<string>,

      include: "«include»",
    },
  },

  // Etapa 03: Sequência com testes e CI
  sequencia: {
    titulo: {
      pt: "Testes e CI do TeamUp",
      en: "TeamUp tests and CI",
    } as Traduzido<string>,

    legenda: {
      pt: "Testes e CI do TeamUp",
      en: "TeamUp tests and CI",
    } as Traduzido<string>,

    descricao: {
      pt: "Diagrama de sequência da construção do TeamUp: o desenvolvedor envia um push ou pull request na main para o GitHub, que dispara a execução no GitHub Actions; ele roda o build e os testes (JUnit 5, Mockito, MockMvc), recebe o resultado e devolve o status da execução, que aparece na alteração.",
      en: "Sequence diagram of the TeamUp build: the developer pushes or opens a pull request on main on GitHub, which triggers the run on GitHub Actions; it runs the build and tests (JUnit 5, Mockito, MockMvc), receives the result and returns the run status, shown on the change.",
    } as Traduzido<string>,

    rotulos: {
      tituloGeralDesktop: {
        pt: "SEQUÊNCIA · CONSTRUÇÃO COM TESTES E CI",
        en: "SEQUENCE · BUILD WITH TESTS AND CI",
      } as Traduzido<string>,

      tituloGeralCelular: {
        pt: "SEQUÊNCIA · TESTES E CI",
        en: "SEQUENCE · TESTS AND CI",
      } as Traduzido<string>,

      desenvolvedor: {
        pt: "Desenvolvedor",
        en: "Developer",
      } as Traduzido<string>,

      github: {
        pt: "GitHub (repositório)",
        en: "GitHub (repository)",
      } as Traduzido<string>,

      githubActions: "GitHub Actions (CI)",

      testes: {
        pt: "Testes (JUnit 5 · Mockito · MockMvc)",
        en: "Tests",
      } as Traduzido<string>,

      pushOuPullRequest: {
        pt: "push ou pull request na main",
        en: "push or pull request on main",
      } as Traduzido<string>,

      disparaExecucao: {
        pt: "dispara a execução",
        en: "triggers the run",
      } as Traduzido<string>,

      buildETestes: {
        pt: "build e testes",
        en: "build and tests",
      } as Traduzido<string>,

      resultado: {
        pt: "resultado",
        en: "result",
      } as Traduzido<string>,

      statusExecucao: {
        pt: "status da execução",
        en: "run status",
      } as Traduzido<string>,

      statusAlteracao: {
        pt: "status na alteração",
        en: "status on the change",
      } as Traduzido<string>,
    },
  },

  // Etapa 04: Implantação
  implantacao: {
    titulo: {
      pt: "Implantação do TeamUp",
      en: "TeamUp deployment",
    } as Traduzido<string>,

    legenda: {
      pt: "Implantação do TeamUp",
      en: "TeamUp deployment",
    } as Traduzido<string>,

    descricao: {
      pt: "Diagrama de implantação do TeamUp: o navegador acessa por HTTPS a VPS própria com Linux, que roda o Nginx (serve o front-end React e repassa /api) e a API REST em Java 21 e Spring Boot; o repositório no GitHub atualiza a VPS por git pull.",
      en: "TeamUp deployment diagram: the browser reaches over HTTPS the own VPS running Linux, which runs Nginx (serves the React front end and forwards /api) and the REST API in Java 21 and Spring Boot; the GitHub repository updates the VPS with git pull.",
    } as Traduzido<string>,

    rotulos: {
      tituloGeral: {
        pt: "IMPLANTAÇÃO · VPS PRÓPRIA",
        en: "DEPLOYMENT · OWN VPS",
      } as Traduzido<string>,

      navegador: {
        pt: "Navegador",
        en: "Browser",
      } as Traduzido<string>,

      repositorio: {
        pt: "Repositório (GitHub)",
        en: "Repository (GitHub)",
      } as Traduzido<string>,

      vpsLinux: "VPS · LINUX",

      nginxDesktop: {
        pt: "Nginx: serve o front-end React e repassa /api",
        en: "serves the React front end and forwards /api",
      } as Traduzido<string>,

      nginxCelular: {
        pt: "front-end e /api",
        en: "front end and /api",
      } as Traduzido<string>,

      apiRest: "API REST: Java 21 · Spring Boot",

      https: "HTTPS",

      gitPull: "git pull",

      slashApi: "/api",
    },
  },
};
