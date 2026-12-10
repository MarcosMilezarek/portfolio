"use client";

import { useId } from "react";
import type { Idioma } from "@/lib/idioma";
import { traduzir } from "@/lib/idioma";
import { diagramaArquiteturaTeamUp } from "@/conteudo/diagramas/arquitetura-teamup";

interface DiagramaArquiteturaTeamUpProps {
  idioma: Idioma;
  className?: string;
}

const fontMonoStyle = { fontFamily: "var(--font-mono), monospace" };
const fontSansStyle = { fontFamily: "var(--font-sans), sans-serif" };

function SvgDesktop({
  tituloId,
  descricaoId,
  idioma,
}: {
  tituloId: string;
  descricaoId: string;
  idioma: Idioma;
}) {
  const corFundo = "var(--cor-fundo)";
  const corSuperficie = "var(--cor-superficie)";
  const corLinhaForte = "var(--cor-linha-forte)";
  const corTinta = "var(--cor-tinta)";
  const corTintaEsmaecida = "var(--cor-tinta-esmaecida)";
  const corLinha = "var(--cor-linha)";

  const { rotulos } = diagramaArquiteturaTeamUp;

  return (
    <svg
      role="img"
      aria-labelledby={`${tituloId} ${descricaoId}`}
      viewBox="0 0 560 480"
      className="w-full h-auto"
      style={{
        backgroundColor: corFundo,
        border: `1px solid ${corLinha}`,
      }}
    >
      <title id={tituloId}>{traduzir(diagramaArquiteturaTeamUp.titulo, idioma)}</title>
      <desc id={descricaoId}>{traduzir(diagramaArquiteturaTeamUp.descricao, idioma)}</desc>

      {/* Título geral */}
      <text
        x={23}
        y={19}
        fontSize="11px"
        fontWeight="500"
        textAnchor="start"
        letterSpacing="0.66px"
        fill={corTintaEsmaecida}
        style={{ ...fontMonoStyle, textTransform: "uppercase" }}
      >
        {traduzir(rotulos.tituloGeral, idioma)}
      </text>

      {/* Portal do Candidato */}
      <rect x={23} y={169} width={128} height={72} fill={corSuperficie} stroke={corLinhaForte} strokeWidth="1" />
      <text x={87} y={199} fontSize="14px" fontWeight="500" textAnchor="middle" fill={corTinta} style={fontSansStyle}>
        {traduzir(rotulos.portalCandidato, idioma)}
      </text>
      <text
        x={87}
        y={219}
        fontSize="11px"
        fontWeight="400"
        textAnchor="middle"
        fill={corTintaEsmaecida}
        style={fontMonoStyle}
      >
        {rotulos.tecReact}
      </text>

      {/* Painel do RH */}
      <rect x={23} y={269} width={128} height={72} fill={corSuperficie} stroke={corLinhaForte} strokeWidth="1" />
      <text x={87} y={299} fontSize="14px" fontWeight="500" textAnchor="middle" fill={corTinta} style={fontSansStyle}>
        {traduzir(rotulos.painelRH, idioma)}
      </text>
      <text
        x={87}
        y={319}
        fontSize="11px"
        fontWeight="400"
        textAnchor="middle"
        fill={corTintaEsmaecida}
        style={fontMonoStyle}
      >
        {rotulos.tecReact}
      </text>

      {/* API / Back-end */}
      <rect x={215} y={199} width={136} height={120} fill={corFundo} stroke={corTinta} strokeWidth="2" />
      <text
        x={283}
        y={239}
        fontSize="14px"
        fontWeight="500"
        textAnchor="middle"
        fill={corTinta}
        style={fontSansStyle}
      >
        {traduzir(rotulos.apiBancoDados, idioma)}
      </text>
      <text
        x={283}
        y={259}
        fontSize="11px"
        fontWeight="400"
        textAnchor="middle"
        fill={corTintaEsmaecida}
        style={fontMonoStyle}
      >
        {rotulos.tecSpringBoot}
      </text>

      {/* Banco de dados */}
      <rect x={395} y={63} width={140} height={80} fill={corSuperficie} stroke={corLinhaForte} strokeWidth="1" />
      <text x={465} y={99} fontSize="14px" fontWeight="500" textAnchor="middle" fill={corTinta} style={fontSansStyle}>
        {traduzir(rotulos.bancodeDados, idioma)}
      </text>
      <text
        x={465}
        y={119}
        fontSize="11px"
        fontWeight="400"
        textAnchor="middle"
        fill={corTintaEsmaecida}
        style={fontMonoStyle}
      >
        {rotulos.tecMySQL}
      </text>

      {/* Armazenamento de arquivos */}
      <rect x={395} y={167} width={140} height={80} fill={corSuperficie} stroke={corLinhaForte} strokeWidth="1" />
      <text
        x={465}
        y={199}
        fontSize="14px"
        fontWeight="500"
        textAnchor="middle"
        fill={corTinta}
        style={fontSansStyle}
      >
        {traduzir(rotulos.armazenamentoArquivos, idioma)}
      </text>

      {/* Serviço de IA */}
      <rect x={395} y={271} width={140} height={80} fill={corSuperficie} stroke={corLinhaForte} strokeWidth="1" />
      <text x={465} y={307} fontSize="14px" fontWeight="500" textAnchor="middle" fill={corTinta} style={fontSansStyle}>
        {traduzir(rotulos.servicoIA, idioma)}
      </text>
      <text
        x={465}
        y={327}
        fontSize="11px"
        fontWeight="400"
        textAnchor="middle"
        fill={corTintaEsmaecida}
        style={fontMonoStyle}
      >
        {rotulos.tecOpenRouter}
      </text>

      {/* Serviço de notificação */}
      <rect x={395} y={375} width={140} height={80} fill={corSuperficie} stroke={corLinhaForte} strokeWidth="1" />
      <text
        x={465}
        y={411}
        fontSize="14px"
        fontWeight="500"
        textAnchor="middle"
        fill={corTinta}
        style={fontSansStyle}
      >
        {traduzir(rotulos.servicoNotificacao, idioma)}
      </text>
      <text
        x={465}
        y={431}
        fontSize="11px"
        fontWeight="400"
        textAnchor="middle"
        fill={corTintaEsmaecida}
        style={fontMonoStyle}
      >
        {traduzir(rotulos.tempoReal, idioma)}
      </text>

      {/* Rótulos de conexão */}
      <text x={167} y={185} fontSize="11px" fontWeight="400" textAnchor="middle" fill={corTintaEsmaecida} style={fontMonoStyle}>
        {rotulos.https}
      </text>

      <text x={167} y={285} fontSize="11px" fontWeight="400" textAnchor="middle" fill={corTintaEsmaecida} style={fontMonoStyle}>
        {rotulos.https}
      </text>
    </svg>
  );
}

function SvgCelular({
  tituloId,
  descricaoId,
  idioma,
}: {
  tituloId: string;
  descricaoId: string;
  idioma: Idioma;
}) {
  const corFundo = "var(--cor-fundo)";
  const corSuperficie = "var(--cor-superficie)";
  const corLinhaForte = "var(--cor-linha-forte)";
  const corTinta = "var(--cor-tinta)";
  const corTintaEsmaecida = "var(--cor-tinta-esmaecida)";
  const corLinha = "var(--cor-linha)";

  const { rotulos } = diagramaArquiteturaTeamUp;

  return (
    <svg
      role="img"
      aria-labelledby={`${tituloId} ${descricaoId}`}
      viewBox="0 0 320 330"
      className="w-full h-auto"
      style={{
        backgroundColor: corFundo,
        border: `1px solid ${corLinha}`,
      }}
    >
      <title id={tituloId}>{traduzir(diagramaArquiteturaTeamUp.titulo, idioma)}</title>
      <desc id={descricaoId}>{traduzir(diagramaArquiteturaTeamUp.descricao, idioma)}</desc>

      {/* Título geral */}
      <text
        x={11}
        y={11}
        fontSize="11px"
        fontWeight="500"
        textAnchor="start"
        letterSpacing="0.66px"
        fill={corTintaEsmaecida}
        style={{ ...fontMonoStyle, textTransform: "uppercase" }}
      >
        {traduzir(rotulos.tituloGeral, idioma)}
      </text>

      {/* Portal do Candidato */}
      <rect x={11} y={37} width={144} height={52} fill={corSuperficie} stroke={corLinhaForte} strokeWidth="1" />
      <text x={83} y={60} fontSize="12px" fontWeight="500" textAnchor="middle" fill={corTinta} style={fontSansStyle}>
        {traduzir(rotulos.portalCandidato, idioma)}
      </text>
      <text
        x={83}
        y={73}
        fontSize="11px"
        fontWeight="400"
        textAnchor="middle"
        fill={corTintaEsmaecida}
        style={fontMonoStyle}
      >
        {rotulos.tecReact}
      </text>

      {/* Painel do RH */}
      <rect x={163} y={37} width={144} height={52} fill={corSuperficie} stroke={corLinhaForte} strokeWidth="1" />
      <text x={235} y={60} fontSize="12px" fontWeight="500" textAnchor="middle" fill={corTinta} style={fontSansStyle}>
        {traduzir(rotulos.painelRH, idioma)}
      </text>
      <text
        x={235}
        y={73}
        fontSize="11px"
        fontWeight="400"
        textAnchor="middle"
        fill={corTintaEsmaecida}
        style={fontMonoStyle}
      >
        {rotulos.tecReact}
      </text>

      {/* API / Back-end */}
      <rect x={11} y={111} width={296} height={44} fill={corFundo} stroke={corTinta} strokeWidth="2" />
      <text
        x={159}
        y={130}
        fontSize="12px"
        fontWeight="500"
        textAnchor="middle"
        fill={corTinta}
        style={fontSansStyle}
      >
        {traduzir(rotulos.apiBancoDados, idioma)}
      </text>
      <text
        x={159}
        y={143}
        fontSize="11px"
        fontWeight="400"
        textAnchor="middle"
        fill={corTintaEsmaecida}
        style={fontMonoStyle}
      >
        {rotulos.tecSpringBoot}
      </text>

      {/* Banco de dados */}
      <rect x={39} y={173} width={268} height={30} fill={corSuperficie} stroke={corLinhaForte} strokeWidth="1" />
      <text x={45} y={192} fontSize="12px" fontWeight="500" textAnchor="start" fill={corTinta} style={fontSansStyle}>
        {traduzir(rotulos.bancodeDados, idioma)}
      </text>
      <text
        x={307}
        y={192}
        fontSize="11px"
        fontWeight="400"
        textAnchor="end"
        fill={corTintaEsmaecida}
        style={fontMonoStyle}
      >
        {rotulos.tecMySQL}
      </text>

      {/* Armazenamento de arquivos */}
      <rect x={39} y={209} width={268} height={30} fill={corSuperficie} stroke={corLinhaForte} strokeWidth="1" />
      <text x={45} y={228} fontSize="12px" fontWeight="500" textAnchor="start" fill={corTinta} style={fontSansStyle}>
        {traduzir(rotulos.armazenamentoArquivos, idioma)}
      </text>

      {/* Serviço de IA */}
      <rect x={39} y={245} width={268} height={30} fill={corSuperficie} stroke={corLinhaForte} strokeWidth="1" />
      <text x={45} y={264} fontSize="12px" fontWeight="500" textAnchor="start" fill={corTinta} style={fontSansStyle}>
        {traduzir(rotulos.servicoIA, idioma)}
      </text>
      <text
        x={307}
        y={264}
        fontSize="11px"
        fontWeight="400"
        textAnchor="end"
        fill={corTintaEsmaecida}
        style={fontMonoStyle}
      >
        {rotulos.tecOpenRouter}
      </text>

      {/* Serviço de notificação */}
      <rect x={39} y={281} width={268} height={30} fill={corSuperficie} stroke={corLinhaForte} strokeWidth="1" />
      <text x={45} y={300} fontSize="12px" fontWeight="500" textAnchor="start" fill={corTinta} style={fontSansStyle}>
        {traduzir(rotulos.servicoNotificacao, idioma)}
      </text>
      <text
        x={307}
        y={300}
        fontSize="11px"
        fontWeight="400"
        textAnchor="end"
        fill={corTintaEsmaecida}
        style={fontMonoStyle}
      >
        {traduzir(rotulos.tempoReal, idioma)}
      </text>

      {/* Rótulos de conexão */}
      <text x={91} y={94} fontSize="11px" fontWeight="400" textAnchor="middle" fill={corTintaEsmaecida} style={fontMonoStyle}>
        {rotulos.https}
      </text>

      <text x={243} y={94} fontSize="11px" fontWeight="400" textAnchor="middle" fill={corTintaEsmaecida} style={fontMonoStyle}>
        {rotulos.https}
      </text>
    </svg>
  );
}

export default function DiagramaArquiteturaTeamUp({ idioma, className = "" }: DiagramaArquiteturaTeamUpProps) {
  const tituloId = useId();
  const descricaoId = useId();

  return (
    <figure className={className}>
      <div className="hidden lg:block">
        <SvgDesktop tituloId={tituloId} descricaoId={descricaoId} idioma={idioma} />
      </div>
      <div className="lg:hidden">
        <SvgCelular tituloId={tituloId} descricaoId={descricaoId} idioma={idioma} />
      </div>
      <figcaption className="sr-only">{traduzir(diagramaArquiteturaTeamUp.legenda, idioma)}</figcaption>
    </figure>
  );
}
