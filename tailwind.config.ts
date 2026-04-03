import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        "text-primary": "var(--text-primary)",
        "text-secondary": "var(--text-secondary)",
        "text-muted": "var(--text-muted)",
        "highlight": "var(--text-vuddy-highlight)",
        "surface": "var(--surface-primary)",
        "surface-sub": "var(--surface-secondary)",
        "btn-primary": "var(--button-primary)",
        "divider": "var(--line-divider-primary)",
        "gray-950": "var(--gray-950)",
        "gray-900": "var(--gray-900)",
        "gray-700": "var(--gray-700)",
        "gray-500": "var(--gray-500)",
        "gray-200": "var(--gray-200)",
        "gray-50": "var(--gray-50)",
      },
      fontFamily: {
        base: ["Pretendard Variable", "Pretendard", "-apple-system", "sans-serif"],
      },
      borderRadius: {
        xs: "var(--radius-xs)",
        base: "var(--radius-base)",
        large: "var(--radius-large)",
        xl: "var(--radius-xl)",
        full: "var(--radius-full)",
      },
      spacing: {
        xs: "var(--spacing-xs)",
        small: "var(--spacing-small)",
        base: "var(--spacing-base)",
        large: "var(--spacing-large)",
        xl: "var(--spacing-xl)",
      },
    },
  },
  plugins: [],
} satisfies Config;
