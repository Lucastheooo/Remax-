/**
 * RE/MAX OPERATION — Tailwind theme mapping
 * DERIVED FROM tokens/tokens.json (single source of truth).
 * Values mirror tokens.css custom properties. If a token changes in
 * tokens.json, regenerate this file — do not diverge color/font by hand.
 *
 * Usage: bg-rmx-primary-red, text-rmx-operation-blue, font-primary,
 *        font-medium (Gotham Medium), text-display, etc.
 */
module.exports = {
  content: [
    "./components/**/*.{js,jsx,ts,tsx,html}",
    "./styleguide/**/*.html",
    "./docs/**/*.md",
  ],
  theme: {
    extend: {
      colors: {
        rmx: {
          // ---- PRIMARY (tricolor) ----
          "primary-red": "#DC1C2E",   // Pantone 1795
          "primary-blue": "#004E9B",  // Pantone 293
          "primary-white": "#FFFFFF",
          // ---- SECONDARY (apoio — nunca em logo/tipografia/globo) ----
          "red-dark": "#B2292E",      // Pantone 1805
          "blue-navy": "#002F6D",     // Pantone 294
          "blue-mid": "#007DC3",      // Pantone 285
          "blue-light": "#A4D7F4",    // Pantone 291
          "gray-700": "#5F6062",      // Pantone 425
          "gray-500": "#7E8083",      // Pantone 424
          "gray-400": "#949CA1",      // Pantone 430
          "gray-200": "#C4C6C8",      // Pantone 421
          // ---- GLOBE (uso RESTRITO ao globo) ----
          "globe-red-base": "#DC1C2E",
          "globe-blue-base": "#004E9B",
          "globe-red-12k": "#C61828",
          "globe-blue-17k": "#004185",
          "globe-red-27k": "#A51220",
          "globe-blue-32k": "#003471",
          "globe-gray-90": "#414042",
          "globe-gray-75": "#636466",
          "globe-gradient-from": "#EBEFF8",
          "globe-gradient-to": "#FFFFFF",
          // ---- LOGO ----
          "logo-black": "#000000",
          "operation-gray": "#414042", // OPERATION (1 de 2 cores válidas)
          "operation-blue": "#004E9B", // OPERATION (2 de 2 cores válidas)
        },
      },
      fontFamily: {
        // Gotham licenciada -> Montserrat (livre, mais próximo) -> Arial
        primary: ['"Gotham"', '"Montserrat"', "Arial", "sans-serif"],
        secondary: ["Arial", "Helvetica", "sans-serif"],
      },
      fontWeight: {
        light: "300", // Gotham Light
        book: "400",  // Gotham Book (regular)
        medium: "500",// Gotham Medium — OPERATION
        bold: "700",  // Gotham Bold
        ultra: "900", // Gotham Ultra
      },
      fontSize: {
        // [size, line-height]
        display: ["3.5rem", { lineHeight: "1.1", letterSpacing: "-0.01em" }],
        title: ["2.5rem", { lineHeight: "1.1", letterSpacing: "-0.01em" }],
        subtitle: ["1.75rem", { lineHeight: "1.25" }],
        heading: ["1.375rem", { lineHeight: "1.25" }],
        "body-lg": ["1.125rem", { lineHeight: "1.5" }],
        body: ["1rem", { lineHeight: "1.5" }],
        caption: ["0.875rem", { lineHeight: "1.5" }],
        small: ["0.75rem", { lineHeight: "1.5" }],
      },
      lineHeight: {
        tight: "1.1",
        snug: "1.25",
        normal: "1.5",
        relaxed: "1.625",
      },
      letterSpacing: {
        tight: "-0.01em",
        normal: "0em",
        wide: "0.08em",
      },
      spacing: {
        "rmx-xs": "4px",
        "rmx-sm": "8px",
        "rmx-md": "16px",
        "rmx-lg": "24px",
        "rmx-xl": "32px",
        "rmx-2xl": "48px",
      },
      borderRadius: {
        "rmx-sm": "4px",
        "rmx-md": "8px",
        "rmx-pill": "999px",
      },
    },
  },
  plugins: [],
};
