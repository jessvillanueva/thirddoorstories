import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: "#070707",
        surface: "#121212",
        "surface-hover": "#181818",
        "surface-active": "#1a1a1a",
        "border-subtle": "rgba(255,255,255,0.12)",
        "border-strong": "rgba(255,255,255,0.20)",
        "text-primary": "#F5F5F0",
        "text-secondary": "rgba(245,245,240,0.65)",
        "text-tertiary": "rgba(245,245,240,0.35)",
        gold: "#D4A574",
        "gold-dark": "#C7925F",
        support: "#4A9B8E",
        error: "#F97373",
      },
      fontFamily: {
        sans: [
          "Inter",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "sans-serif",
        ],
      },
      fontSize: {
        overline: ["11px", { letterSpacing: "0.28em", lineHeight: "1.4" }],
        "body-sm": ["14px", { lineHeight: "1.4" }],
        "body-base": ["16px", { lineHeight: "1.6" }],
        "body-lg": ["18px", { lineHeight: "1.6" }],
        "heading-3": ["20px", { lineHeight: "1.3" }],
        "heading-2": ["28px", { lineHeight: "1.2" }],
        "heading-1-mobile": ["32px", { lineHeight: "1.15" }],
        "heading-1": ["48px", { lineHeight: "1.15" }],
      },
      borderRadius: {
        card: "16px",
        btn: "8px",
        input: "10px",
      },
      maxWidth: {
        content: "960px",
        prose: "640px",
      },
      boxShadow: {
        video: "0 22px 60px rgba(0,0,0,0.65)",
        card: "0 4px 24px rgba(0,0,0,0.3)",
        "gold-glow": "0 0 0 1px #D4A574, 0 8px 32px rgba(212,165,116,0.1)",
      },
    },
  },
  plugins: [],
};

export default config;
