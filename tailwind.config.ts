import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        charcoal: "#1C1C1E",
        terracotta: {
          DEFAULT: "#C4622D",
          dark: "#A6501F",
          light: "#D97A45",
        },
        warmwhite: "#F9F6F1",
        surface: "#FFFFFF",
        muted: "#6B7280",
        hairline: "#E5E0D8",
      },
      fontFamily: {
        sans: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-syne)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "ui-monospace", "monospace"],
      },
      boxShadow: {
        soft: "0 1px 2px rgba(28,28,30,0.04), 0 8px 24px rgba(28,28,30,0.06)",
        card: "0 1px 2px rgba(28,28,30,0.05), 0 12px 32px rgba(28,28,30,0.08)",
      },
      backgroundImage: {
        "dot-grid":
          "radial-gradient(circle at 1px 1px, rgba(28,28,30,0.08) 1px, transparent 0)",
      },
      backgroundSize: {
        "dot-grid": "24px 24px",
      },
      letterSpacing: {
        tightest: "-0.035em",
      },
    },
  },
  plugins: [],
};

export default config;
