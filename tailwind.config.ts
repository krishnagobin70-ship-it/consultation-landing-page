import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "rgb(var(--color-primary) / <alpha-value>)",
          dark: "rgb(var(--color-primary-dark) / <alpha-value>)",
        },
        secondary: "rgb(var(--color-secondary) / <alpha-value>)",
        surface: "rgb(var(--color-background) / <alpha-value>)",
        soft: "rgb(var(--color-soft-background) / <alpha-value>)",
        ink: "rgb(var(--color-text) / <alpha-value>)",
        muted: "rgb(var(--color-muted-text) / <alpha-value>)",
        line: "rgb(var(--color-border) / <alpha-value>)",
        danger: "rgb(var(--color-error) / <alpha-value>)",
        whatsapp: "rgb(var(--color-whatsapp) / <alpha-value>)",
      },
      boxShadow: {
        soft: "0 18px 50px -24px rgba(79, 70, 229, 0.22)",
      },
    },
  },
  plugins: [],
};

export default config;
