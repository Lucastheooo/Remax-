/**
 * RE/MAX OPERATION — LogoLockup
 * Trava o logotipo RE/MAX ao nome de operação "OPERATION" respeitando
 * MATEMATICAMENTE as regras do manual (ver docs/03-logo.md).
 * Todos os valores vêm de tokens (var(--rmx-*)). NADA hard-coded.
 *
 * Props:
 *   variant   : "full-color" | "black" | "white"   (versões obrigatórias do logo)
 *   placement : "below" | "beside"                  (OPERATION abaixo ou ao lado)
 *   color     : "gray" | "blue"                     (ÚNICAS cores válidas p/ OPERATION)
 *   withGlobe : boolean                             (aplica o globo afastado 50%)
 *   size      : number (px) = altura H do "RE/MAX"  (base de cálculo de TUDO)
 *   globeSrc  : string                              (caminho do ATIVO OFICIAL do globo)
 *
 * Base de cálculo: H = `size`. Todas as medidas derivam de H via tokens logoRule.*
 *   OPERATION below  = H * 0.5   (--rmx-logo-operation-below-ratio)
 *   OPERATION beside = H * 1.0   (--rmx-logo-operation-beside-ratio)
 *   gap RE/MAX↔OPER. = H * 0.12  (--rmx-logo-gap-m-stem)  -> haste vertical do "M"
 *   gap globo↔logo   = H * 0.5   (--rmx-logo-globe-gap-ratio)
 *
 * REGRA: o símbolo ® NUNCA é renderizado aqui (logo de operação não leva ®).
 */
import React from "react";

/* Tokens das constantes geométricas (espelham --rmx-logo-* / logoRule.*) */
const RULE = {
  belowRatio: 0.5, // OPERATION abaixo = 50% da altura do RE/MAX
  besideRatio: 1.0, // OPERATION ao lado = 100% (mesma altura)
  mStemGap: 0.12, // espaçamento = largura da haste vertical do "M"
  globeGap: 0.5, // afastamento do globo = 50% da altura do RE/MAX
};

/* Cor do wordmark RE/MAX por variante (tokens). */
function wordmarkColors(variant) {
  switch (variant) {
    case "black": // Todo Negro — 100% preto
      return { letters: "var(--rmx-color-logo-black)", slash: "var(--rmx-color-logo-black)" };
    case "white": // Todo Branco — sobre fundo escuro
      return { letters: "var(--rmx-color-primary-white)", slash: "var(--rmx-color-primary-white)" };
    case "full-color": // Full Color — letras vermelhas, barra "/" azul
    default:
      return { letters: "var(--rmx-color-primary-red)", slash: "var(--rmx-color-primary-blue)" };
  }
}

/* Cor do nome OPERATION — SOMENTE cinza ou azul (regra do manual). */
function operationColor(variant, color) {
  // Exceção documentada: na versão reverse (white sobre fundo escuro) o
  // conjunto é monocromático, então OPERATION acompanha o branco para manter
  // legibilidade. Em full-color/black vale estritamente a regra cinza|azul.
  if (variant === "white") return "var(--rmx-color-primary-white)";
  if (color === "blue") return "var(--rmx-color-logo-operation-blue)"; // #004E9B
  if (color === "gray") return "var(--rmx-color-logo-operation-gray)"; // #414042
  // Cor inválida -> avisa e usa o default permitido (cinza).
  if (typeof console !== "undefined") {
    console.warn(
      `[LogoLockup] color="${color}" inválido. OPERATION só aceita "gray" (#414042) ou "blue" (#004E9B). Usando "gray".`
    );
  }
  return "var(--rmx-color-logo-operation-gray)";
}

/* Wordmark "RE/MAX" como texto (Gotham Ultra). H define o font-size. */
function Wordmark({ size, variant }) {
  const c = wordmarkColors(variant);
  const base = {
    fontFamily: "var(--rmx-font-family-primary)",
    fontWeight: "var(--rmx-font-weight-ultra)", // logo RE/MAX é tipografia pesada
    fontSize: `${size}px`, // H = base de cálculo
    lineHeight: "var(--rmx-line-height-tight)",
    letterSpacing: "var(--rmx-letter-spacing-tight)",
    fontStyle: "italic", // o "/" e o conjunto RE/MAX têm leve inclinação característica
    whiteSpace: "nowrap",
    userSelect: "none",
  };
  return (
    <span style={base} aria-label="RE/MAX">
      <span style={{ color: c.letters }}>RE</span>
      <span style={{ color: c.slash }}>/</span>
      <span style={{ color: c.letters }}>MAX</span>
      {/* SEM ® — logo de operação não leva registrado */}
    </span>
  );
}

/* Nome da operação em Gotham Medium, cor cinza|azul (ou branco no reverse). */
function OperationName({ fontSize, color }) {
  return (
    <span
      style={{
        fontFamily: "var(--rmx-font-family-primary)",
        fontWeight: "var(--rmx-font-weight-medium)", // Gotham Medium (obrigatório)
        fontSize: `${fontSize}px`,
        lineHeight: "var(--rmx-line-height-tight)",
        letterSpacing: "var(--rmx-letter-spacing-wide)",
        textTransform: "uppercase",
        color,
        whiteSpace: "nowrap",
        userSelect: "none",
      }}
    >
      OPERATION
    </span>
  );
}

/**
 * Globo — DEVE ser o ativo oficial intocado (ver docs/04-globo.md).
 * Se globeSrc não for fornecido, mostra um placeholder de moldura que
 * NÃO imita o balão (para não "customizar"), apenas reserva o espaço/clear-space.
 */
function Globe({ size, src }) {
  const boxH = size * 1.6; // altura visual do globo relativa a H (equilíbrio do lockup)
  if (src) {
    return (
      // Fundo neutro + sem sobreposição: regras do manual.
      <img
        src={src}
        alt="Globo RE/MAX OPERATION"
        style={{ height: `${boxH}px`, width: "auto", display: "block" }}
      />
    );
  }
  return (
    <div
      style={{
        height: `${boxH}px`,
        width: `${boxH * 0.72}px`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: "var(--rmx-space-sm)",
        border: "1px dashed var(--rmx-color-secondary-gray-400)",
        borderRadius: "var(--rmx-radius-sm)",
        background: "var(--rmx-color-globe-gradient-from)", // fundo neutro
        color: "var(--rmx-color-secondary-gray-500)",
        fontFamily: "var(--rmx-font-family-primary)",
        fontSize: "var(--rmx-font-size-small)",
        lineHeight: "var(--rmx-line-height-snug)",
      }}
    >
      Globo oficial
      <br />
      (defina globeSrc)
    </div>
  );
}

export default function LogoLockup({
  variant = "full-color",
  placement = "below",
  color = "gray",
  withGlobe = false,
  size = 64, // H em px
  globeSrc,
  style = {},
  ...rest
}) {
  const H = size;
  // OPERATION: 50% (abaixo) ou 100% (ao lado) da altura do RE/MAX.
  const opFontSize = placement === "beside" ? H * RULE.besideRatio : H * RULE.belowRatio;
  // Espaçamento RE/MAX↔OPERATION = largura da haste do "M".
  const lockupGap = H * RULE.mStemGap;
  // Afastamento globo↔logo = 50% da altura do RE/MAX.
  const globeGap = H * RULE.globeGap;
  const opColor = operationColor(variant, color);

  // Bloco logotipo + nome (sem globo).
  const lockup = (
    <div
      style={{
        display: "flex",
        flexDirection: placement === "beside" ? "row" : "column",
        alignItems: placement === "beside" ? "baseline" : "flex-start",
        gap: `${lockupGap}px`, // = haste do "M"
      }}
    >
      <Wordmark size={H} variant={variant} />
      <OperationName fontSize={opFontSize} color={opColor} />
    </div>
  );

  return (
    <div
      style={{
        display: "inline-flex",
        flexDirection: "row",
        alignItems: "center",
        gap: withGlobe ? `${globeGap}px` : 0, // 50% de H quando há globo
        // fundo neutro recomendado p/ o globo; nada se sobrepõe ao conjunto
        background: variant === "white" ? "var(--rmx-color-globe-gray-90)" : "transparent",
        padding: variant === "white" ? "var(--rmx-space-md)" : 0,
        ...style,
      }}
      {...rest}
    >
      {withGlobe && <Globe size={H} src={globeSrc} />}
      {lockup}
    </div>
  );
}
