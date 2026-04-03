import type { Config } from "tailwindcss";
import { figmaTheme } from "./theme.js";

const { typo } = figmaTheme;

const figmaFontFamily = Object.fromEntries(
  Object.entries(typo).filter(
    ([k]) => k.includes("font-family") || k === "family-mono",
  ),
);

const figmaFontSize = Object.fromEntries(
  Object.entries(typo).filter(
    ([k]) =>
      (k.includes("size") && !k.includes("font-family")) ||
      k.startsWith("scale-") ||
      k === "icon-small",
  ),
);

const figmaFontWeight = Object.fromEntries(
  Object.entries(typo).filter(
    ([k]) =>
      k.includes("font-weight") ||
      k === "weight-regular" ||
      k === "weight-bold",
  ),
);

const figmaRadius = Object.fromEntries(
  Object.entries(figmaTheme.size).filter(([k]) => k.startsWith("radius-")),
);

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        "text-primary": "var(--text-primary)",
        "text-secondary": "var(--text-secondary)",
        "text-muted": "var(--text-muted)",
        highlight: "var(--text-vuddy-highlight)",
        surface: "var(--surface-primary)",
        "surface-sub": "var(--surface-secondary)",
        "btn-primary": "var(--button-primary)",
        divider: "var(--line-divider-primary)",
        "gray-950": "var(--gray-950)",
        "gray-900": "var(--gray-900)",
        "gray-700": "var(--gray-700)",
        "gray-500": "var(--gray-500)",
        "gray-200": "var(--gray-200)",
        "gray-50": "var(--gray-50)",
        figma: figmaTheme.color,
      },
      fontFamily: {
        base: ["Pretendard Variable", "Pretendard", "-apple-system", "sans-serif"],
        figma: figmaFontFamily,
      },
      fontSize: {
        figma: figmaFontSize,
      },
      fontWeight: {
        figma: figmaFontWeight,
      },
      lineHeight: {
        figma: {
          tight: figmaTheme.lineHeight.tight,
          body: figmaTheme.lineHeight.body,
          code: figmaTheme.lineHeight.code,
        },
      },
      borderRadius: {
        xs: "var(--radius-xs)",
        base: "var(--radius-base)",
        large: "var(--radius-large)",
        xl: "var(--radius-xl)",
        full: "var(--radius-full)",
        figma: figmaRadius,
      },
      spacing: {
        xs: "var(--spacing-xs)",
        small: "var(--spacing-small)",
        base: "var(--spacing-base)",
        large: "var(--spacing-large)",
        xl: "var(--spacing-xl)",
        figma: figmaTheme.size,
      },
    },
  },
  plugins: [],
} satisfies Config;
