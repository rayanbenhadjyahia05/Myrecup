import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Tokens sémantiques (pilotés par variables CSS -> mode clair/sombre)
        bg: "rgb(var(--bg) / <alpha-value>)",
        surface: "rgb(var(--surface) / <alpha-value>)",
        ink: {
          DEFAULT: "rgb(var(--ink) / <alpha-value>)",
          muted: "rgb(var(--ink-muted) / <alpha-value>)",
          faint: "rgb(var(--ink-faint) / <alpha-value>)",
        },
        // Palette Sa7ti (couleurs de marque fixes)
        primary: {
          DEFAULT: "#1E6F9F", // bleu principal
          50: "#EAF3F8",
          100: "#D3E6F1",
          200: "#A7CDE3",
          300: "#7BB4D5",
          400: "#4F9BC7",
          500: "#1E6F9F",
          600: "#185A80",
          700: "#124560",
          800: "#0C2F40",
          900: "#061820",
        },
        mint: {
          DEFAULT: "#2FBF8F", // vert menthe accent
          50: "#E9F9F3",
          100: "#CFF2E4",
          200: "#9FE6C9",
          300: "#6FD9AE",
          400: "#3FCC93",
          500: "#2FBF8F",
          600: "#269972",
          700: "#1C7356",
          800: "#134D39",
          900: "#09261D",
        },
        cream: "#F6F8FB", // fond blanc cassé
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        glass: "0 8px 32px rgba(30, 111, 159, 0.12)",
      },
      keyframes: {
        "fade-in-up": {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-in-up": "fade-in-up 0.5s ease-out both",
      },
    },
  },
  plugins: [],
};

export default config;
