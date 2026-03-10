import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: "var(--color-canvas)",
        surface: "var(--color-surface)",
        ink: { DEFAULT: "var(--color-ink)", muted: "var(--color-ink-muted)" },
        muted: "var(--color-muted)",
        accent: { DEFAULT: "var(--color-accent)", hover: "var(--color-accent-hover)", soft: "var(--color-accent-soft)", text: "var(--color-accent-text)" },
        highlight: { DEFAULT: "var(--color-highlight)", soft: "var(--color-highlight-soft)" },
        line: "var(--color-line)",
        grid: "var(--color-grid)",
        success: "var(--state-success)",
        warning: "var(--state-warning)",
        error: "var(--state-error)",
      },
      fontFamily: {
        sans: ["var(--font-body)", "sans-serif"],
        heading: ["var(--font-heading)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      boxShadow: {
        panel: "0 1px 3px rgba(0,0,0,0.08)",
        "panel-hover": "0 8px 24px rgba(0,0,0,0.12)",
        "accent-glow": "0 0 20px rgba(138,99,4,0.15)",
      },
      transitionTimingFunction: { smooth: "cubic-bezier(0.22, 1, 0.36, 1)" },
      transitionDuration: { fast: "200ms", base: "400ms", slow: "600ms" },
    },
  },
  plugins: [],
};
export default config;
