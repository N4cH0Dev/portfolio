/**
 * Hex twins of the OKLCH design tokens in src/styles/tokens.css (light mode).
 * next/og (Satori) cannot read CSS variables or oklch(), so the social image
 * and the favicon use these exact sRGB conversions. Keep in sync with tokens.css.
 */
export const ogColors = {
  paper: "#f4f7fb", // --color-paper
  paper2: "#eaeef4", // --color-paper-2
  ink: "#12161c", // --color-ink
  ink2: "#43484f", // --color-ink-2
  muted: "#60656c", // --color-muted
  rule: "#ced3db", // --color-rule
  accent: "#003d8b", // --color-accent
  accentInk: "#f4f7fb", // --color-accent-ink
  status: "#006c42", // --color-status
  statusBg: "#dcf2e6", // --color-status-bg
} as const;
