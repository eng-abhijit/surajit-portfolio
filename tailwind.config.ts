import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        background: "rgb(var(--background) / <alpha-value>)",
        surface: "rgb(var(--surface) / <alpha-value>)",
        card: "rgb(var(--card) / <alpha-value>)",
        "card-border": "rgb(var(--card-border) / <alpha-value>)",
        accent: "rgb(var(--accent) / <alpha-value>)",
        "accent-2": "rgb(var(--accent-2) / <alpha-value>)",
        text: "rgb(var(--text) / <alpha-value>)",
        muted: "rgb(var(--muted) / <alpha-value>)"
      },
      boxShadow: {
        glow: "0 0 0 1px rgb(var(--card-border) / 0.45), 0 24px 80px rgb(var(--shadow-glow) / 0.2)"
      },
      backgroundImage: {
        "mesh-radial":
          "radial-gradient(circle at 20% -10%, rgba(102,227,255,0.22), transparent 32%), radial-gradient(circle at 90% 10%, rgba(141,247,178,0.18), transparent 30%), radial-gradient(circle at 50% 100%, rgba(88,146,255,0.2), transparent 42%)"
      }
    }
  },
  plugins: []
};

export default config;
