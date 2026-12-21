/**
 * Raw elhuzain token values, for places CSS can't reach (charts, canvas, OG
 * images). Everywhere else, use the Tailwind utilities.
 *
 * Mirrors app/globals.css: change both together. Lengths are in px and letter
 * spacing is in em.
 */
export const tokens = {
  themes: {
    light: {
      color: {
        paper: "#ffffff",
        "paper-raised": "#fafafa",
        frame: "#e9e9e7",
        line: "#e0e0de",
        "line-strong": "#c7c7c4",
        ink: "#1a1a1a",
        "ink-soft": "#555555",
        "ink-muted": "#666665",
        accent: "#1a1a1a", // = ink
      },
      shadow: {
        soft: "0 1px 2px rgba(26, 26, 26, 0.04), 0 8px 24px rgba(26, 26, 26, 0.06)",
      },
    },
    dark: {
      color: {
        paper: "#121212",
        "paper-raised": "#1a1a1a",
        frame: "#262625",
        line: "#2c2c2b",
        "line-strong": "#3d3d3b",
        ink: "#ededeb",
        "ink-soft": "#b0b0ad",
        "ink-muted": "#8f8f8c",
        accent: "#ededeb", // = ink
      },
      shadow: {
        soft: "0 1px 2px rgba(0, 0, 0, 0.3), 0 8px 24px rgba(0, 0, 0, 0.45)",
      },
    },
  },
  font: {
    serif: '"Instrument Serif", "Iowan Old Style", Georgia, serif',
    sans: 'Inter, -apple-system, "Segoe UI", system-ui, sans-serif',
  },
  text: {
    display: { font: "serif", size: 80, lineHeight: 80, weight: 400, letterSpacing: -0.02 },
    h1: { font: "serif", size: 56, lineHeight: 60, weight: 400, letterSpacing: -0.015 },
    h2: { font: "serif", size: 36, lineHeight: 40, weight: 400, letterSpacing: -0.01 },
    h3: { font: "serif", size: 26, lineHeight: 30, weight: 400, letterSpacing: -0.005 },
    "body-lg": { font: "sans", size: 19, lineHeight: 30, weight: 400, letterSpacing: -0.01 },
    body: { font: "sans", size: 16, lineHeight: 26, weight: 400, letterSpacing: 0 },
    caption: { font: "sans", size: 14, lineHeight: 20, weight: 400, letterSpacing: 0 },
    label: { font: "sans", size: 12, lineHeight: 16, weight: 500, letterSpacing: 0.06 },
  },
  spacing: {
    "frame-pad": 8,
    "space-s": 16,
    "space-m": 32,
    "space-l": 64,
    "space-xl": 128,
  },
  radius: { sm: 10, md: 16, lg: 24, pill: 999 },
  container: { narrow: 550, wide: 960 },
  breakpoint: { stack: 720, "grid-2": 1024 },
} as const;

/** App extension: chat app only, not part of the core system. */
export const appTokens = {
  color: {
    danger: "#c8372d", // same in both themes, with white text
  },
} as const;

export type ThemeName = keyof typeof tokens.themes;
export type ColorToken = keyof (typeof tokens.themes)["light"]["color"];
export type TextToken = keyof typeof tokens.text;
