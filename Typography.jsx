/**
 * RE/MAX OPERATION — Typography
 * Todos os valores vêm de tokens (tokens.css → var(--rmx-*)). NADA hard-coded.
 * Importe tokens.css uma vez na aplicação:  import "../tokens/tokens.css";
 *
 * Escala (ver docs/02-tipografia.md):
 *   display | title(h1) | subtitle(h2) | heading(h3) | body-lg | body | caption | small
 */
import React from "react";

/* Mapa variante -> tag + tokens. Todos referenciam var(--rmx-*). */
const VARIANTS = {
  display: {
    tag: "h1",
    fontSize: "var(--rmx-font-size-display)",
    fontWeight: "var(--rmx-font-weight-ultra)", // Gotham Ultra (título máximo)
    lineHeight: "var(--rmx-line-height-tight)",
    letterSpacing: "var(--rmx-letter-spacing-tight)",
  },
  title: {
    tag: "h1",
    fontSize: "var(--rmx-font-size-title)",
    fontWeight: "var(--rmx-font-weight-bold)", // Gotham Bold
    lineHeight: "var(--rmx-line-height-tight)",
    letterSpacing: "var(--rmx-letter-spacing-tight)",
  },
  subtitle: {
    tag: "h2",
    fontSize: "var(--rmx-font-size-subtitle)",
    fontWeight: "var(--rmx-font-weight-medium)", // Gotham Medium
    lineHeight: "var(--rmx-line-height-snug)",
    letterSpacing: "var(--rmx-letter-spacing-normal)",
  },
  heading: {
    tag: "h3",
    fontSize: "var(--rmx-font-size-heading)",
    fontWeight: "var(--rmx-font-weight-medium)",
    lineHeight: "var(--rmx-line-height-snug)",
    letterSpacing: "var(--rmx-letter-spacing-normal)",
  },
  "body-lg": {
    tag: "p",
    fontSize: "var(--rmx-font-size-body-lg)",
    fontWeight: "var(--rmx-font-weight-book)", // Gotham Book
    lineHeight: "var(--rmx-line-height-normal)",
    letterSpacing: "var(--rmx-letter-spacing-normal)",
  },
  body: {
    tag: "p",
    fontSize: "var(--rmx-font-size-body)",
    fontWeight: "var(--rmx-font-weight-book)",
    lineHeight: "var(--rmx-line-height-normal)",
    letterSpacing: "var(--rmx-letter-spacing-normal)",
  },
  caption: {
    tag: "span",
    fontSize: "var(--rmx-font-size-caption)",
    fontWeight: "var(--rmx-font-weight-book)",
    lineHeight: "var(--rmx-line-height-normal)",
    letterSpacing: "var(--rmx-letter-spacing-normal)",
  },
  small: {
    tag: "span",
    fontSize: "var(--rmx-font-size-small)",
    fontWeight: "var(--rmx-font-weight-medium)",
    lineHeight: "var(--rmx-line-height-normal)",
    letterSpacing: "var(--rmx-letter-spacing-wide)", // labels em caixa alta
  },
};

/* Cores de texto permitidas (tokens). Vermelho só para destaque/título. */
const TONES = {
  default: "var(--rmx-color-secondary-gray-700)", // corpo: 6.3:1 sobre branco
  strong: "var(--rmx-color-secondary-blue-navy)", // 12.9:1 sobre branco
  brand: "var(--rmx-color-primary-red)", // destaque/título apenas
  blue: "var(--rmx-color-primary-blue)",
  inverse: "var(--rmx-color-primary-white)", // sobre fundos escuros/primários
  muted: "var(--rmx-color-secondary-gray-500)",
};

export default function Typography({
  variant = "body",
  tone = "default",
  as,
  uppercase = false,
  children,
  style = {},
  ...rest
}) {
  const v = VARIANTS[variant] || VARIANTS.body;
  const Tag = as || v.tag;

  const css = {
    fontFamily: "var(--rmx-font-family-primary)", // Gotham + fallback Montserrat/Arial
    fontSize: v.fontSize,
    fontWeight: v.fontWeight,
    lineHeight: v.lineHeight,
    letterSpacing: v.letterSpacing,
    color: TONES[tone] || TONES.default,
    margin: 0,
    textTransform: uppercase ? "uppercase" : "none",
    ...style,
  };

  return (
    <Tag style={css} {...rest}>
      {children}
    </Tag>
  );
}
