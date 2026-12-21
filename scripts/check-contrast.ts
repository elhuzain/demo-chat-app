// Checks WCAG text contrast for the design tokens.
// Run with: npx tsx scripts/check-contrast.ts
import { tokens, type ColorToken, type ThemeName } from "../lib/tokens";

const MIN_RATIO = 4.5;
const themes: ThemeName[] = ["light", "dark"];
const inks: ColorToken[] = ["ink", "ink-soft", "ink-muted"];
const surfaces: ColorToken[] = ["paper", "paper-raised", "frame"];

function luminance(hex: string): number {
  const [r, g, b] = [1, 3, 5].map((start) => {
    const channel = parseInt(hex.slice(start, start + 2), 16) / 255;
    return channel <= 0.04045
      ? channel / 12.92
      : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

const results = themes.flatMap((theme) => {
  const { color } = tokens.themes[theme];
  return inks.flatMap((ink) =>
    surfaces.map((surface) => ({
      label: `${theme}: ${ink} on ${surface}`,
      ratio: contrast(color[ink], color[surface]),
    })),
  );
});

for (const { label, ratio } of results) {
  console.log(
    `${ratio >= MIN_RATIO ? "pass" : "FAIL"}  ${ratio.toFixed(2)}:1  ${label}`,
  );
}

const lowest = results.reduce((a, b) => (b.ratio < a.ratio ? b : a));
console.log(`\nLowest: ${lowest.ratio.toFixed(2)}:1 (${lowest.label})`);

if (lowest.ratio < MIN_RATIO) {
  console.error(`Contrast below ${MIN_RATIO}:1`);
  process.exitCode = 1;
}
