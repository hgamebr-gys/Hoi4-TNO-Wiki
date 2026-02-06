import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./content/**/*.{mdx}"
  ],
  theme: {
    extend: {
      colors: {
        "surface-900": "#0b0f14",
        "surface-800": "#0f1520",
        "surface-700": "#141c2a",
        "surface-600": "#1c2638",
        accent: "#6d7cff",
        "accent-soft": "#8ea0ff"
      },
      boxShadow: {
        soft: "0 20px 50px rgba(0,0,0,0.35)",
        card: "0 10px 30px rgba(0,0,0,0.25)"
      }
    }
  },
  plugins: []
};

export default config;
