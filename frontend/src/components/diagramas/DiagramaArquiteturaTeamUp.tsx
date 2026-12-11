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

function quebrar(texto: string, separador: string): [string, string] {
  const i = texto.lastIndexOf(separador);
  return [texto.slice(0, i), texto.slice(i + separador.length)];
}

function SvgDesktop({
  tituloId,
  descricaoId,
  markerId,
  idioma,
}: {
  tituloId: string;
  descricaoId: string;
  markerId: string;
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
      <defs>
        <marker
          id={markerId}
          markerWidth="10"
          markerHeight="10"
          refX="9"
          refY="3"
          orient="auto"
        >
          <polygon points="0 0, 10 3, 0 6" fill={corTintaEsmaecida} />
        </marker>
      </defs>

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
      <rect x={23} y={169} width={140} height={72} fill={corSuperficie} stroke={corLinhaForte} strokeWidth="1" />
      <text x={93} y={193} fontSize="14px" fontWeight="500" textAnchor="middle" fill={corTinta} style={fontSansStyle}>
        {quebrar(traduzir(rotulos.portalCandidato, idioma), " ").map((linha, i) => (
          <tspan key={linha} x={93} dy={i === 0 ? 0 : 16}>
            {linha}
          </tspan>
        ))}
      </text>
      <text
        x={93}
        y={229}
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
        {quebrar(rotulos.tecSpringBoot, " · ").map((linha, i) => (
          <tspan key={linha} x={283} dy={i === 0 ? 0 : 14}>
            {linha}
          </tspan>
        ))}
      </text>

      {/* Banco de dados */}
      <rect x={380} y={63} width={160} height={80} fill={corSuperficie} stroke={corLinhaForte} strokeWidth="1" />
      <text x={460} y={99} fontSize="14px" fontWeight="500" textAnchor="middle" fill={corTinta} style={fontSansStyle}>
        {traduzir(rotulos.bancodeDados, idioma)}
      </text>
      <text
        x={460}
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
      <rect x={380} y={167} width={160} height={80} fill={corSuperficie} stroke={corLinhaForte} strokeWidth="1" />
      <text
        x={460}
        y={197}
        fontSize="14px"
        fontWeight="500"
        textAnchor="middle"
        fill={corTinta}
        style={fontSansStyle}
      >
        <tspan x={460} dy="0">
          {idioma === 'pt' ? 'Armazenamento' : 'File'}
        </tspan>
        <tspan x={460} dy="16">
          {idioma === 'pt' ? 'de arquivos' : 'storage'}
        </tspan>
      </text>

      {/* Serviço de IA */}
      <rect x={380} y={271} width={160} height={80} fill={corSuperficie} stroke={corLinhaForte} strokeWidth="1" />
      <text x={460} y={307} fontSize="14px" fontWeight="500" textAnchor="middle" fill={corTinta} style={fontSansStyle}>
        {traduzir(rotulos.servicoIA, idioma)}
      </text>
      <text
        x={460}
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
      <rect x={380} y={375} width={160} height={80} fill={corSuperficie} stroke={corLinhaForte} strokeWidth="1" />
      <text
        x={460}
        y={401}
        fontSize="14px"
        fontWeight="500"
        textAnchor="middle"
        fill={corTinta}
        style={fontSansStyle}
      >
        {quebrar(traduzir(rotulos.servicoNotificacao, idioma), " ").map((linha, i) => (
          <tspan key={linha} x={460} dy={i === 0 ? 0 : 16}>
            {linha}
          </tspan>
        ))}
      </text>
      <text
        x={460}
        y={437}
        fontSize="11px"
        fontWeight="400"
        textAnchor="middle"
        fill={corTintaEsmaecida}
        style={fontMonoStyle}
      >
        {traduzir(rotulos.tempoReal, idioma)}
      </text>

      {/* Conexões da arquitetura */}
      {/* Portal -> API */}
      <line x1={163} y1={205} x2={215} y2={235} stroke={corTintaEsmaecida} strokeWidth="1.5" markerEnd={`url(#${markerId})`} />
      {/* Painel -> API */}
      <line x1={163} y1={305} x2={215} y2={259} stroke={corTintaEsmaecida} strokeWidth="1.5" markerEnd={`url(#${markerId})`} />
      {/* API -> Banco */}
      <line x1={351} y1={225} x2={380} y2={103} stroke={corTintaEsmaecida} strokeWidth="1.5" markerEnd={`url(#${markerId})`} />
      {/* API -> Armazenamento */}
      <line x1={351} y1={245} x2={380} y2={207} stroke={corTintaEsmaecida} strokeWidth="1.5" markerEnd={`url(#${markerId})`} />
      {/* API -> IA */}
      <line x1={351} y1={259} x2={380} y2={311} stroke={corTintaEsmaecida} strokeWidth="1.5" markerEnd={`url(#${markerId})`} />
      {/* API -> Notificação */}
      <line x1={351} y1={275} x2={380} y2={415} stroke={corTintaEsmaecida} strokeWidth="1.5" markerEnd={`url(#${markerId})`} />

      {/* Rótulos de conexão */}
      <text x={185} y={185} fontSize="11px" fontWeight="400" textAnchor="middle" fill={corTintaEsmaecida} style={fontMonoStyle}>
        {rotulos.https}
      </text>

      <text x={178} y={312} fontSize="11px" fontWeight="400" textAnchor="start" fill={corTintaEsmaecida} style={fontMonoStyle}>
        {rotulos.https}
      </text>

      {/* Rótulo Tempo real da ligação */}
      <text x={354} y={345} fontSize="11px" fontWeight="400" textAnchor="end" fill={corTintaEsmaecida} style={fontMonoStyle}>
        {traduzir(rotulos.tempoReal, idioma)}
      </text>
    </svg>
  );
}

function SvgCelular({
  tituloId,
  descricaoId,
  markerId,
  idioma,
}: {
  tituloId: string;
  descricaoId: string;
  markerId: string;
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
      <defs>
        <marker
          id={markerId}
          markerWidth="10"
          markerHeight="10"
          refX="9"
          refY="3"
          orient="auto"
        >
          <polygon points="0 0, 10 3, 0 6" fill={corTintaEsmaecida} />
        </marker>
      </defs>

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

      {/* Conexões da arquitetura */}
      {/* Portal -> API */}
      <line x1={83} y1={89} x2={159} y2={111} stroke={corTintaEsmaecida} strokeWidth="1.5" markerEnd={`url(#${markerId})`} />
      {/* Painel -> API */}
      <line x1={235} y1={89} x2={159} y2={111} stroke={corTintaEsmaecida} strokeWidth="1.5" markerEnd={`url(#${markerId})`} />
      {/* API -> Banco */}
      <line x1={20} y1={155} x2={20} y2={296} stroke={corTintaEsmaecida} strokeWidth="1.5" />
      {/* Tronco -> Banco, Armazenamento, IA, Notificação */}
      {[188, 224, 260, 296].map((y) => (
        <line key={y} x1={20} y1={y} x2={39} y2={y} stroke={corTintaEsmaecida} strokeWidth="1.5" markerEnd={`url(#${markerId})`} />
      ))}

      {/* Rótulos de conexão */}
      <text x={76} y={104} fontSize="11px" fontWeight="400" textAnchor="end" fill={corTintaEsmaecida} style={fontMonoStyle}>
        {rotulos.https}
      </text>

      <text x={242} y={104} fontSize="11px" fontWeight="400" textAnchor="start" fill={corTintaEsmaecida} style={fontMonoStyle}>
        {rotulos.https}
      </text>
    </svg>
  );
}

export default function DiagramaArquiteturaTeamUp({ idioma, className = "" }: DiagramaArquiteturaTeamUpProps) {
  const baseId = useId();
  const tituloDesktop = `${baseId}-titulo-desktop`;
  const descricaoDesktop = `${baseId}-descricao-desktop`;
  const tituloCelular = `${baseId}-titulo-celular`;
  const descricaoCelular = `${baseId}-descricao-celular`;
  const markerIdDesktop = `${baseId}-arrowhead-desktop`;
  const markerIdCelular = `${baseId}-arrowhead-celular`;

  return (
    <figure className={className}>
      <div className="hidden lg:block">
        <SvgDesktop tituloId={tituloDesktop} descricaoId={descricaoDesktop} markerId={markerIdDesktop} idioma={idioma} />
      </div>
      <div className="lg:hidden">
        <SvgCelular tituloId={tituloCelular} descricaoId={descricaoCelular} markerId={markerIdCelular} idioma={idioma} />
      </div>
      <figcaption className="sr-only">{traduzir(diagramaArquiteturaTeamUp.legenda, idioma)}</figcaption>
    </figure>
  );
}
