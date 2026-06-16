/**
 * RE/MAX OPERATION — Badge / Tag
 * Todos os valores vêm de tokens (var(--rmx-*)). NADA hard-coded.
 * Usa primárias (sólidas) e secundárias (sutis) — nunca tons do globo.
 */
import React from "react";

const VARIANTS = {
  // Sólidas (primárias) — texto branco (ver contraste em docs/01-cores.md)
  red: {
    background: "var(--rmx-color-primary-red)",
    color: "var(--rmx-color-primary-white)",
  },
  blue: {
    background: "var(--rmx-color-primary-blue)",
    color: "var(--rmx-color-primary-white)",
  },
  navy: {
    background: "var(--rmx-color-secondary-blue-navy)",
    color: "var(--rmx-color-primary-white)",
  },
  // Sutis (secundárias) — fundo claro, texto escuro
  "blue-soft": {
    background: "var(--rmx-color-secondary-blue-light)",
    color: "var(--rmx-color-secondary-blue-navy)",
  },
  neutral: {
    background: "var(--rmx-color-secondary-gray-200)",
    color: "var(--rmx-color-secondary-gray-700)",
  },
};

export default function Badge({ variant = "red", children, style = {}, ...rest }) {
  const v = VARIANTS[variant] || VARIANTS.red;

  const css = {
    display: "inline-flex",
    alignItems: "center",
    fontFamily: "var(--rmx-font-family-primary)",
    fontWeight: "var(--rmx-font-weight-medium)", // Gotham Medium
    fontSize: "var(--rmx-font-size-small)",
    letterSpacing: "var(--rmx-letter-spacing-wide)",
    textTransform: "uppercase",
    padding: "var(--rmx-space-xs) var(--rmx-space-sm)",
    borderRadius: "var(--rmx-radius-pill)",
    lineHeight: "var(--rmx-line-height-tight)",
    ...v,
    ...style,
  };

  return (
    <span style={css} {...rest}>
      {children}
    </span>
  );
}
