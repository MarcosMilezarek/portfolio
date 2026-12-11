"use client";

import { useId } from "react";
import type { Idioma } from "@/lib/idioma";
import { traduzir } from "@/lib/idioma";
import DiagramaArquiteturaTeamUp from "./DiagramaArquiteturaTeamUp";
import { etapas } from "@/conteudo/diagramas/etapas";

interface IlustracaoEtapaProps {
  etapa: 1 | 2 | 3 | 4;
  idioma: Idioma;
  className?: string;
}

const fontMonoStyle = { fontFamily: "var(--font-mono), monospace" };
const fontSansStyle = { fontFamily: "var(--font-sans), sans-serif" };

// Etapa 01: Casos de uso
function SvgCasosDeUsoDesktop({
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

  const { rotulos } = etapas.casosDeUso;

  const useCases = [
    rotulos.realizarLogin,
    rotulos.cadastrarCurriculo,
    rotulos.visualizarVagas,
    rotulos.acompanharProcesso,
    rotulos.enviarDocumentos,
    rotulos.candidatarSeVaga,
    rotulos.triagemAssistidaPorIA,
    rotulos.gerenciarVagas,
    rotulos.visualizarInscritos,
    rotulos.atualizarAndamento,
  ];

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
      <title id={tituloId}>{traduzir(etapas.casosDeUso.titulo, idioma)}</title>
      <desc id={descricaoId}>{traduzir(etapas.casosDeUso.descricao, idioma)}</desc>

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

      {/* Fronteira do sistema - retângulo */}
      <rect x={127} y={47} width={304} height={410} fill="none" stroke={corLinhaForte} strokeWidth="1" />

      {/* Casos de uso */}
      {useCases.map((useCase, i) => {
        const y = 59 + i * 36;

        return (
          <g key={i}>
            <ellipse
              cx={279}
              cy={y}
              rx={80}
              ry={16}
              fill={corSuperficie}
              stroke={corLinhaForte}
              strokeWidth="1"
            />
            <text
              x={279}
              y={y + 4}
              fontSize="11px"
              fontWeight="500"
              textAnchor="middle"
              fill={corTinta}
              style={fontSansStyle}
            >
              {traduzir(useCase, idioma)}
            </text>

            {/* Linha de «include» para Triagem */}
            {i === 5 && (
              <>
                <line
                  x1={279}
                  y1={y + 16}
                  x2={279}
                  y2={y + 25}
                  stroke={corTintaEsmaecida}
                  strokeWidth="0.5"
                  strokeDasharray="2,2"
                />
                <text
                  x={240}
                  y={y + 32}
                  fontSize="10px"
                  fontWeight="400"
                  fill={corTintaEsmaecida}
                  style={fontMonoStyle}
                >
                  {rotulos.include}
                </text>
              </>
            )}
          </g>
        );
      })}

      {/* Ator: Candidato */}
      <g>
        <circle cx={55} cy={80} r={5} fill={corTinta} />
        <line x1={55} y1={85} x2={55} y2={105} stroke={corTinta} strokeWidth="1" />
        <line x1={35} y1={95} x2={75} y2={95} stroke={corTinta} strokeWidth="1" />
        <line x1={55} y1={105} x2={40} y2={125} stroke={corTinta} strokeWidth="1" />
        <line x1={55} y1={105} x2={70} y2={125} stroke={corTinta} strokeWidth="1" />

        {/* Linha conectando ao sistema */}
        <line x1={75} y1={130} x2={127} y2={70} stroke={corTintaEsmaecida} strokeWidth="0.5" />

        <text
          x={55}
          y={150}
          fontSize="12px"
          fontWeight="400"
          textAnchor="middle"
          fill={corTinta}
          style={fontMonoStyle}
        >
          {traduzir(rotulos.candidato, idioma)}
        </text>
      </g>

      {/* Ator: RH */}
      <g>
        <circle cx={503} cy={160} r={5} fill={corTinta} />
        <line x1={503} y1={165} x2={503} y2={185} stroke={corTinta} strokeWidth="1" />
        <line x1={483} y1={175} x2={523} y2={175} stroke={corTinta} strokeWidth="1" />
        <line x1={503} y1={185} x2={488} y2={205} stroke={corTinta} strokeWidth="1" />
        <line x1={503} y1={185} x2={518} y2={205} stroke={corTinta} strokeWidth="1" />

        {/* Linha conectando ao sistema */}
        <line x1={483} y1={210} x2={431} y2={150} stroke={corTintaEsmaecida} strokeWidth="0.5" />

        <text
          x={503}
          y={230}
          fontSize="12px"
          fontWeight="400"
          textAnchor="middle"
          fill={corTinta}
          style={fontMonoStyle}
        >
          {traduzir(rotulos.rh, idioma)}
        </text>
      </g>

      {/* Ator: Sistema de IA */}
      <g>
        <circle cx={50} cy={240} r={5} fill={corTinta} />
        <line x1={50} y1={245} x2={50} y2={265} stroke={corTinta} strokeWidth="1" />
        <line x1={30} y1={255} x2={70} y2={255} stroke={corTinta} strokeWidth="1" />
        <line x1={50} y1={265} x2={35} y2={285} stroke={corTinta} strokeWidth="1" />
        <line x1={50} y1={265} x2={65} y2={285} stroke={corTinta} strokeWidth="1" />

        {/* Linha conectando ao sistema */}
        <line x1={70} y1={290} x2={127} y2={250} stroke={corTintaEsmaecida} strokeWidth="0.5" />

        <text
          x={50}
          y={310}
          fontSize="12px"
          fontWeight="400"
          textAnchor="middle"
          fill={corTinta}
          style={fontMonoStyle}
        >
          {traduzir(rotulos.sistemaDeIA, idioma)}
        </text>
      </g>
    </svg>
  );
}

function SvgCasosDeUsoCelular({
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

  const { rotulos } = etapas.casosDeUso;

  const useCases = [
    rotulos.realizarLogin,
    rotulos.cadastrarCurriculo,
    rotulos.visualizarVagas,
    rotulos.acompanharProcesso,
    rotulos.enviarDocumentos,
    rotulos.candidatarSeVaga,
    rotulos.triagemAssistidaPorIA,
    rotulos.gerenciarVagas,
    rotulos.visualizarInscritos,
    rotulos.atualizarAndamento,
  ];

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
      <title id={tituloId}>{traduzir(etapas.casosDeUso.titulo, idioma)}</title>
      <desc id={descricaoId}>{traduzir(etapas.casosDeUso.descricao, idioma)}</desc>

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

      {/* Fronteira do sistema - retângulo */}
      <rect x={67} y={33} width={184} height={282} fill="none" stroke={corLinhaForte} strokeWidth="1" />

      {/* Casos de uso - 2 colunas */}
      {useCases.map((useCase, i) => {
        const col = i % 2;
        const row = Math.floor(i / 2);
        const x = 97 + col * 60;
        const y = 50 + row * 25;

        return (
          <g key={i}>
            <ellipse
              cx={x}
              cy={y}
              rx={28}
              ry={10}
              fill={corSuperficie}
              stroke={corLinhaForte}
              strokeWidth="1"
            />
            <text
              x={x}
              y={y + 3}
              fontSize="9px"
              fontWeight="500"
              textAnchor="middle"
              fill={corTinta}
              style={fontSansStyle}
            >
              {traduzir(useCase, idioma)}
            </text>
          </g>
        );
      })}

      {/* Ator: Candidato */}
      <g>
        <circle cx={15} cy={60} r={3} fill={corTinta} />
        <line x1={15} y1={63} x2={15} y2={75} stroke={corTinta} strokeWidth="0.5" />
        <line x1={8} y1={70} x2={22} y2={70} stroke={corTinta} strokeWidth="0.5" />
        <line x1={15} y1={75} x2={6} y2={85} stroke={corTinta} strokeWidth="0.5" />
        <line x1={15} y1={75} x2={24} y2={85} stroke={corTinta} strokeWidth="0.5" />
        <line x1={24} y1={87} x2={67} y2={60} stroke={corTintaEsmaecida} strokeWidth="0.5" />

        <text
          x={15}
          y={102}
          fontSize="10px"
          fontWeight="400"
          textAnchor="middle"
          fill={corTinta}
          style={fontMonoStyle}
        >
          {traduzir(rotulos.candidato, idioma)}
        </text>
      </g>

      {/* Ator: RH */}
      <g>
        <circle cx={305} cy={90} r={3} fill={corTinta} />
        <line x1={305} y1={93} x2={305} y2={105} stroke={corTinta} strokeWidth="0.5" />
        <line x1={298} y1={100} x2={312} y2={100} stroke={corTinta} strokeWidth="0.5" />
        <line x1={305} y1={105} x2={296} y2={115} stroke={corTinta} strokeWidth="0.5" />
        <line x1={305} y1={105} x2={314} y2={115} stroke={corTinta} strokeWidth="0.5" />
        <line x1={296} y1={117} x2={251} y2={110} stroke={corTintaEsmaecida} strokeWidth="0.5" />

        <text
          x={305}
          y={132}
          fontSize="10px"
          fontWeight="400"
          textAnchor="middle"
          fill={corTinta}
          style={fontMonoStyle}
        >
          {traduzir(rotulos.rh, idioma)}
        </text>
      </g>

      {/* Ator: Sistema de IA */}
      <g>
        <circle cx={15} cy={180} r={3} fill={corTinta} />
        <line x1={15} y1={183} x2={15} y2={195} stroke={corTinta} strokeWidth="0.5" />
        <line x1={8} y1={190} x2={22} y2={190} stroke={corTinta} strokeWidth="0.5" />
        <line x1={15} y1={195} x2={6} y2={205} stroke={corTinta} strokeWidth="0.5" />
        <line x1={15} y1={195} x2={24} y2={205} stroke={corTinta} strokeWidth="0.5" />
        <line x1={24} y1={207} x2={67} y2={180} stroke={corTintaEsmaecida} strokeWidth="0.5" />

        <text
          x={15}
          y={222}
          fontSize="10px"
          fontWeight="400"
          textAnchor="middle"
          fill={corTinta}
          style={fontMonoStyle}
        >
          {traduzir(rotulos.sistemaDeIA, idioma)}
        </text>
      </g>
    </svg>
  );
}

// Etapa 03: Sequência
function SvgSequenciaDesktop({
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
  const corLinhaForte = "var(--cor-linha-forte)";
  const corTinta = "var(--cor-tinta)";
  const corTintaEsmaecida = "var(--cor-tinta-esmaecida)";
  const corLinha = "var(--cor-linha)";

  const { rotulos } = etapas.sequencia;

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
      <title id={tituloId}>{traduzir(etapas.sequencia.titulo, idioma)}</title>
      <desc id={descricaoId}>{traduzir(etapas.sequencia.descricao, idioma)}</desc>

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
        {traduzir(rotulos.tituloGeralDesktop, idioma)}
      </text>

      {/* Atores/participantes */}
      {[
        { x: 60, label: rotulos.desenvolvedor },
        { x: 155, label: rotulos.github },
        { x: 280, label: rotulos.githubActions, isStatic: true },
        { x: 430, label: rotulos.testes },
      ].map((actor, i) => (
        <g key={i}>
          {/* Caixa */}
          <rect x={actor.x - 50} y={40} width={100} height={40} fill="var(--cor-superficie)" stroke={corLinhaForte} strokeWidth="1" />
          <text
            x={actor.x}
            y={65}
            fontSize="10px"
            fontWeight="500"
            textAnchor="middle"
            fill={corTinta}
            style={fontSansStyle}
          >
            {typeof actor.label === "string" ? actor.label : traduzir(actor.label, idioma)}
          </text>

          {/* Linha de vida */}
          <line x1={actor.x} y1={80} x2={actor.x} y2={450} stroke={corTintaEsmaecida} strokeWidth="0.5" strokeDasharray="2,2" />
        </g>
      ))}

      {/* Interações */}
      {/* 1. Desenvolvedor -> GitHub: push */}
      <line x1={60} y1={120} x2={105} y2={120} stroke={corTintaEsmaecida} strokeWidth="1" markerEnd={`url(#${markerId})`} />
      <text x={82} y={110} fontSize="10px" textAnchor="middle" fill={corTintaEsmaecida} style={fontMonoStyle}>
        {traduzir(rotulos.pushOuPullRequest, idioma)}
      </text>

      {/* 2. GitHub -> GitHub Actions: triggers */}
      <line x1={155} y1={150} x2={230} y2={150} stroke={corTintaEsmaecida} strokeWidth="1" markerEnd={`url(#${markerId})`} />
      <text x={192} y={140} fontSize="10px" textAnchor="middle" fill={corTintaEsmaecida} style={fontMonoStyle}>
        {traduzir(rotulos.disparaExecucao, idioma)}
      </text>

      {/* 3. GitHub Actions -> Testes: build */}
      <line x1={280} y1={180} x2={380} y2={180} stroke={corTintaEsmaecida} strokeWidth="1" markerEnd={`url(#${markerId})`} />
      <text x={330} y={170} fontSize="10px" textAnchor="middle" fill={corTintaEsmaecida} style={fontMonoStyle}>
        {traduzir(rotulos.buildETestes, idioma)}
      </text>

      {/* 4. Testes -> GitHub Actions: resultado */}
      <line x1={380} y1={210} x2={280} y2={210} stroke={corTintaEsmaecida} strokeWidth="1" strokeDasharray="2,2" markerEnd={`url(#${markerId})`} />
      <text x={330} y={225} fontSize="10px" textAnchor="middle" fill={corTintaEsmaecida} style={fontMonoStyle}>
        {traduzir(rotulos.resultado, idioma)}
      </text>

      {/* 5. GitHub Actions -> GitHub: status */}
      <line x1={230} y1={240} x2={155} y2={240} stroke={corTintaEsmaecida} strokeWidth="1" strokeDasharray="2,2" markerEnd={`url(#${markerId})`} />
      <text x={192} y={255} fontSize="10px" textAnchor="middle" fill={corTintaEsmaecida} style={fontMonoStyle}>
        {traduzir(rotulos.statusExecucao, idioma)}
      </text>

      {/* 6. GitHub -> Desenvolvedor: status */}
      <line x1={105} y1={270} x2={60} y2={270} stroke={corTintaEsmaecida} strokeWidth="1" strokeDasharray="2,2" markerEnd={`url(#${markerId})`} />
      <text x={90} y={285} fontSize="10px" textAnchor="middle" fill={corTintaEsmaecida} style={fontMonoStyle}>
        {traduzir(rotulos.statusAlteracao, idioma)}
      </text>

      {/* SVG marker for arrowhead */}
      <defs>
        <marker id={markerId} markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
          <polygon points="0 0, 10 3, 0 6" fill={corTintaEsmaecida} />
        </marker>
      </defs>
    </svg>
  );
}

function SvgSequenciaCelular({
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
  const corLinhaForte = "var(--cor-linha-forte)";
  const corTinta = "var(--cor-tinta)";
  const corTintaEsmaecida = "var(--cor-tinta-esmaecida)";
  const corLinha = "var(--cor-linha)";

  const { rotulos } = etapas.sequencia;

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
      <title id={tituloId}>{traduzir(etapas.sequencia.titulo, idioma)}</title>
      <desc id={descricaoId}>{traduzir(etapas.sequencia.descricao, idioma)}</desc>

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
        {traduzir(rotulos.tituloGeralCelular, idioma)}
      </text>

      {/* Atores/participantes - 3 no celular (GitHub + GitHub Actions combinados em um) */}
      {[
        { x: 50, label: rotulos.desenvolvedor },
        { x: 160, label: rotulos.github },
        { x: 270, label: rotulos.testes },
      ].map((actor, i) => (
        <g key={i}>
          {/* Caixa */}
          <rect x={actor.x - 35} y={30} width={70} height={35} fill="var(--cor-superficie)" stroke={corLinhaForte} strokeWidth="1" />
          <text
            x={actor.x}
            y={52}
            fontSize="10px"
            fontWeight="500"
            textAnchor="middle"
            fill={corTinta}
            style={fontSansStyle}
          >
            {typeof actor.label === "string" ? actor.label : traduzir(actor.label, idioma)}
          </text>

          {/* Linha de vida */}
          <line x1={actor.x} y1={65} x2={actor.x} y2={320} stroke={corTintaEsmaecida} strokeWidth="0.5" strokeDasharray="2,2" />
        </g>
      ))}

      {/* Interações */}
      {/* 1. Dev -> GitHub/Actions: push */}
      <line x1={50} y1={90} x2={125} y2={90} stroke={corTintaEsmaecida} strokeWidth="1" markerEnd={`url(#${markerId})`} />
      <text x={87} y={82} fontSize="9px" textAnchor="middle" fill={corTintaEsmaecida} style={fontMonoStyle}>
        {traduzir(rotulos.pushOuPullRequest, idioma)}
      </text>

      {/* 2. GitHub/Actions -> Testes: build */}
      <line x1={160} y1={120} x2={235} y2={120} stroke={corTintaEsmaecida} strokeWidth="1" markerEnd={`url(#${markerId})`} />
      <text x={197} y={112} fontSize="9px" textAnchor="middle" fill={corTintaEsmaecida} style={fontMonoStyle}>
        {traduzir(rotulos.buildETestes, idioma)}
      </text>

      {/* 3. Testes -> GitHub/Actions: result */}
      <line x1={235} y1={150} x2={50} y2={150} stroke={corTintaEsmaecida} strokeWidth="1" strokeDasharray="2,2" markerEnd={`url(#${markerId})`} />
      <text x={142} y={165} fontSize="9px" textAnchor="middle" fill={corTintaEsmaecida} style={fontMonoStyle}>
        {traduzir(rotulos.resultado, idioma)}
      </text>

      {/* SVG marker for arrowhead */}
      <defs>
        <marker id={markerId} markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
          <polygon points="0 0, 10 3, 0 6" fill={corTintaEsmaecida} />
        </marker>
      </defs>
    </svg>
  );
}

// Etapa 04: Implantação
function SvgImplantacaoDesktop({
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

  const { rotulos } = etapas.implantacao;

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
      <title id={tituloId}>{traduzir(etapas.implantacao.titulo, idioma)}</title>
      <desc id={descricaoId}>{traduzir(etapas.implantacao.descricao, idioma)}</desc>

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

      {/* Navegador (esquerda) */}
      <g>
        <rect x={23} y={80} width={80} height={60} fill={corSuperficie} stroke={corLinhaForte} strokeWidth="1" />
        <text x={63} y={115} fontSize="12px" fontWeight="500" textAnchor="middle" fill={corTinta} style={fontSansStyle}>
          {traduzir(rotulos.navegador, idioma)}
        </text>
      </g>

      {/* VPS · Linux (centro) */}
      <g>
        <rect x={160} y={40} width={260} height={380} fill={corSuperficie} stroke={corTinta} strokeWidth="2" />
        <text x={290} y={62} fontSize="12px" fontWeight="500" textAnchor="middle" fill={corTinta} style={fontSansStyle}>
          {rotulos.vpsLinux}
        </text>

        {/* Nginx */}
        <rect x={175} y={100} width={190} height={70} fill={corSuperficie} stroke={corLinhaForte} strokeWidth="1" />
        <text x={270} y={125} fontSize="11px" fontWeight="500" textAnchor="middle" fill={corTinta} style={fontSansStyle}>
          Nginx
        </text>
        <text x={270} y={145} fontSize="8px" fontWeight="400" textAnchor="middle" fill={corTintaEsmaecida} style={fontMonoStyle}>
          {traduzir(rotulos.nginxDesktop, idioma)}
        </text>

        {/* API REST */}
        <rect x={175} y={200} width={190} height={70} fill={corSuperficie} stroke={corLinhaForte} strokeWidth="1" />
        <text x={270} y={225} fontSize="11px" fontWeight="500" textAnchor="middle" fill={corTinta} style={fontSansStyle}>
          API REST
        </text>
        <text x={270} y={260} fontSize="9px" fontWeight="400" textAnchor="middle" fill={corTintaEsmaecida} style={fontMonoStyle}>
          {rotulos.apiRest}
        </text>
      </g>

      {/* Repositório (direita) */}
      <g>
        <rect x={430} y={80} width={107} height={60} fill={corSuperficie} stroke={corLinhaForte} strokeWidth="1" />
        <text x={483} y={105} fontSize="10px" fontWeight="500" textAnchor="middle" fill={corTinta} style={fontSansStyle}>
          {traduzir(rotulos.repositorio, idioma)}
        </text>
      </g>

      {/* Setas */}
      {/* Navegador -> Nginx (HTTPS) */}
      <line x1={103} y1={110} x2={175} y2={130} stroke={corTintaEsmaecida} strokeWidth="1" markerEnd={`url(#${markerId})`} />
      <text x={135} y={100} fontSize="10px" textAnchor="middle" fill={corTintaEsmaecida} style={fontMonoStyle}>
        {rotulos.https}
      </text>

      {/* Nginx -> API (/api) */}
      <line x1={270} y1={170} x2={270} y2={200} stroke={corTintaEsmaecida} strokeWidth="1" markerEnd={`url(#${markerId})`} />
      <text x={310} y={190} fontSize="10px" fill={corTintaEsmaecida} style={fontMonoStyle}>
        {rotulos.slashApi}
      </text>

      {/* Repositório -> VPS (git pull) */}
      <line x1={430} y1={110} x2={365} y2={110} stroke={corTintaEsmaecida} strokeWidth="1" strokeDasharray="2,2" markerEnd={`url(#${markerId})`} />
      <text x={395} y={100} fontSize="10px" textAnchor="middle" fill={corTintaEsmaecida} style={fontMonoStyle}>
        {rotulos.gitPull}
      </text>

      {/* SVG marker for arrowhead */}
      <defs>
        <marker id={markerId} markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
          <polygon points="0 0, 10 3, 0 6" fill={corTintaEsmaecida} />
        </marker>
      </defs>
    </svg>
  );
}

function SvgImplantacaoCelular({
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

  const { rotulos } = etapas.implantacao;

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
      <title id={tituloId}>{traduzir(etapas.implantacao.titulo, idioma)}</title>
      <desc id={descricaoId}>{traduzir(etapas.implantacao.descricao, idioma)}</desc>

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

      {/* Navegador */}
      <g>
        <rect x={20} y={40} width={60} height={45} fill={corSuperficie} stroke={corLinhaForte} strokeWidth="1" />
        <text x={50} y={68} fontSize="10px" fontWeight="500" textAnchor="middle" fill={corTinta} style={fontSansStyle}>
          {traduzir(rotulos.navegador, idioma)}
        </text>
      </g>

      {/* VPS · Linux */}
      <g>
        <rect x={100} y={30} width={200} height={280} fill={corSuperficie} stroke={corTinta} strokeWidth="2" />
        <text x={200} y={48} fontSize="10px" fontWeight="500" textAnchor="middle" fill={corTinta} style={fontSansStyle}>
          {rotulos.vpsLinux}
        </text>

        {/* Nginx */}
        <rect x={120} y={70} width={160} height={45} fill={corSuperficie} stroke={corLinhaForte} strokeWidth="1" />
        <text x={200} y={88} fontSize="10px" fontWeight="500" textAnchor="middle" fill={corTinta} style={fontSansStyle}>
          Nginx
        </text>
        <text x={200} y={110} fontSize="8px" fontWeight="400" textAnchor="middle" fill={corTintaEsmaecida} style={fontMonoStyle}>
          {traduzir(rotulos.nginxCelular, idioma)}
        </text>

        {/* API REST */}
        <rect x={120} y={140} width={160} height={45} fill={corSuperficie} stroke={corLinhaForte} strokeWidth="1" />
        <text x={200} y={158} fontSize="10px" fontWeight="500" textAnchor="middle" fill={corTinta} style={fontSansStyle}>
          API REST
        </text>
        <text x={200} y={180} fontSize="8px" fontWeight="400" textAnchor="middle" fill={corTintaEsmaecida} style={fontMonoStyle}>
          {rotulos.apiRest}
        </text>
      </g>

      {/* Repositório */}
      <g>
        <rect x={220} y={260} width={80} height={45} fill={corSuperficie} stroke={corLinhaForte} strokeWidth="1" />
        <text x={260} y={278} fontSize="8px" fontWeight="500" textAnchor="middle" fill={corTinta} style={fontMonoStyle}>
          {traduzir(rotulos.repositorio, idioma)}
        </text>
      </g>

      {/* Setas */}
      {/* Navegador -> Nginx */}
      <line x1={80} y1={62} x2={120} y2={92} stroke={corTintaEsmaecida} strokeWidth="1" markerEnd={`url(#${markerId})`} />
      <text x={105} y={70} fontSize="8px" fill={corTintaEsmaecida} style={fontMonoStyle}>
        {rotulos.https}
      </text>

      {/* Repositório -> VPS */}
      <line x1={220} y1={282} x2={280} y2={190} stroke={corTintaEsmaecida} strokeWidth="1" strokeDasharray="2,2" markerEnd={`url(#${markerId})`} />
      <text x={245} y={260} fontSize="8px" fill={corTintaEsmaecida} style={fontMonoStyle}>
        git pull
      </text>

      {/* SVG marker for arrowhead */}
      <defs>
        <marker id={markerId} markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
          <polygon points="0 0, 10 3, 0 6" fill={corTintaEsmaecida} />
        </marker>
      </defs>
    </svg>
  );
}

export default function IlustracaoEtapa({ etapa, idioma, className = "" }: IlustracaoEtapaProps) {
  const baseId = useId();
  const tituloIdDesktop = `${baseId}_titulo_desktop`;
  const descricaoIdDesktop = `${baseId}_descricao_desktop`;
  const tituloIdCelular = `${baseId}_titulo_celular`;
  const descricaoIdCelular = `${baseId}_descricao_celular`;
  const markerIdSequenciaDesktop = `${baseId}_arrowhead_sequencia_desktop`;
  const markerIdSequenciaCelular = `${baseId}_arrowhead_sequencia_celular`;
  const markerIdImplantacaoDesktop = `${baseId}_arrowhead_implantacao_desktop`;
  const markerIdImplantacaoCelular = `${baseId}_arrowhead_implantacao_celular`;

  if (etapa === 2) {
    return <DiagramaArquiteturaTeamUp idioma={idioma} className={className} />;
  }

  if (etapa === 1) {
    return (
      <figure className={className}>
        <div className="hidden lg:block">
          <SvgCasosDeUsoDesktop tituloId={tituloIdDesktop} descricaoId={descricaoIdDesktop} idioma={idioma} />
        </div>
        <div className="lg:hidden">
          <SvgCasosDeUsoCelular tituloId={tituloIdCelular} descricaoId={descricaoIdCelular} idioma={idioma} />
        </div>
        <figcaption className="sr-only">{traduzir(etapas.casosDeUso.legenda, idioma)}</figcaption>
      </figure>
    );
  }

  if (etapa === 3) {
    return (
      <figure className={className}>
        <div className="hidden lg:block">
          <SvgSequenciaDesktop tituloId={tituloIdDesktop} descricaoId={descricaoIdDesktop} markerId={markerIdSequenciaDesktop} idioma={idioma} />
        </div>
        <div className="lg:hidden">
          <SvgSequenciaCelular tituloId={tituloIdCelular} descricaoId={descricaoIdCelular} markerId={markerIdSequenciaCelular} idioma={idioma} />
        </div>
        <figcaption className="sr-only">{traduzir(etapas.sequencia.legenda, idioma)}</figcaption>
      </figure>
    );
  }

  if (etapa === 4) {
    return (
      <figure className={className}>
        <div className="hidden lg:block">
          <SvgImplantacaoDesktop tituloId={tituloIdDesktop} descricaoId={descricaoIdDesktop} markerId={markerIdImplantacaoDesktop} idioma={idioma} />
        </div>
        <div className="lg:hidden">
          <SvgImplantacaoCelular tituloId={tituloIdCelular} descricaoId={descricaoIdCelular} markerId={markerIdImplantacaoCelular} idioma={idioma} />
        </div>
        <figcaption className="sr-only">{traduzir(etapas.implantacao.legenda, idioma)}</figcaption>
      </figure>
    );
  }

  return null;
}
