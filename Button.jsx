/**
 * RE/MAX OPERATION — Button
 * Todos os valores vêm de tokens (var(--rmx-*)). NADA hard-coded.
 *
 * Pares de contraste (ver docs/01-cores.md §1.4):
 *   - primary  : branco sobre azul  #004E9B → 8.2:1 (AAA)
 *   - danger   : branco sobre verm. #DC1C2E → 4.9:1 (AA)
 *   - secondary: navy sobre branco com borda → texto 12.9:1 (AAA)
 */
import React from "react";

const VARIANTS = {
  // Botão primário da marca — branco sobre AZUL (melhor contraste, AAA)
  primary: {
    background: "var(--rmx-color-primary-blue)",
    color: "var(--rmx-color-primary-white)",
    border: "2px solid var(--rmx-color-primary-blue)",
  },
  // Ação de ênfase — branco sobre VERMELHO (AA)
  danger: {
    background: "var(--rmx-color-primary-red)",
    color: "var(--rmx-color-primary-white)",
    border: "2px solid var(--rmx-color-primary-red)",
  },
  // Secundário — contorno azul, texto navy sobre branco
  secondary: {
    background: "var(--rmx-color-primary-white)",
    color: "var(--rmx-color-secondary-blue-navy)",
    border: "2px solid var(--rmx-color-primary-blue)",
  },
  // Sobre fundo escuro — branco com contorno branco
  inverse: {
    background: "transparent",
    color: "var(--rmx-color-primary-white)",
    border: "2px solid var(--rmx-color-primary-white)",
  },
};

const SIZES = {
  sm: { fontSize: "var(--rmx-font-size-caption)", padding: "var(--rmx-space-xs) var(--rmx-space-md)" },
  md: { fontSize: "var(--rmx-font-size-body)", padding: "var(--rmx-space-sm) var(--rmx-space-lg)" },
  lg: { fontSize: "var(--rmx-font-size-body-lg)", padding: "var(--rmx-space-md) var(--rmx-space-xl)" },
};

export default function Button({
  variant = "primary",
  size = "md",
  children,
  style = {},
  ...rest
}) {
  const v = VARIANTS[variant] || VARIANTS.primary;
  const s = SIZES[size] || SIZES.md;

  const css = {
    fontFamily: "var(--rmx-font-family-primary)",
    fontWeight: "var(--rmx-font-weight-medium)", // Gotham Medium
    letterSpacing: "var(--rmx-letter-spacing-wide)",
    textTransform: "uppercase",
    borderRadius: "var(--rmx-radius-sm)",
    cursor: "pointer",
    lineHeight: "var(--rmx-line-height-tight)",
    transition: "filter 120ms ease",
    ...v,
    ...s,
    ...style,
  };

  return (
    <button
      style={css}
      onMouseEnter={(e) => (e.currentTarget.style.filter = "brightness(0.92)")}
      onMouseLeave={(e) => (e.currentTarget.style.filter = "none")}
      {...rest}
    >
      {children}
    </button>
  );
}
