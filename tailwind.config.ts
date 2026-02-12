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
        charcoal: "#2B2B2B",
        offwhite: "#F5F5F0",
        gold: "#D4A574",
        teal: "#4A9B8E",
        sage: "#8B9D83",
        text: {
          primary: "#1A1A1A",
          secondary: "#666666",
          inverted: "#F5F5F0",
        },
        border: "#E0E0E0",
      },
    },
  },
  plugins: [],
};
export default config;
