import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        serif: ["'Playfair Display'", "Georgia", "serif"],
        sans: ["'DM Sans'", "system-ui", "sans-serif"],
        mono: ["'DM Mono'", "monospace"],
      },
      colors: {
        burgundy: {
          50:  "#fdf2f4",
          100: "#fce7eb",
          200: "#f9d0d9",
          300: "#f4a8b8",
          400: "#ed7591",
          500: "#e0466d",
          600: "#c42f55",
          700: "#a42245",
          800: "#8a1f3e",
          900: "#761e39",
          950: "#420c1b",
        },
        parchment: {
          50:  "#fdfaf5",
          100: "#faf4e8",
          200: "#f4e8d0",
          300: "#ebd5ad",
          400: "#dfbc82",
          500: "#d4a45f",
          600: "#c68c47",
          700: "#a6723b",
          800: "#865c34",
          900: "#6d4c2e",
        },
        ink: {
          50:  "#f6f5f0",
          100: "#eae8df",
          200: "#d3d0c2",
          300: "#b6b19d",
          400: "#9a937b",
          500: "#857c65",
          600: "#6e6655",
          700: "#5a5345",
          800: "#4b463c",
          900: "#413d35",
          950: "#222018",
        },
      },
      backgroundImage: {
        "paper-texture": "url('/paper-texture.svg')",
      },
      boxShadow: {
        "calendar": "0 20px 60px -10px rgba(66, 12, 27, 0.25), 0 4px 16px -4px rgba(66, 12, 27, 0.15)",
        "day-hover": "0 4px 12px rgba(196, 47, 85, 0.2)",
        "note-card": "0 2px 8px rgba(0,0,0,0.08), inset 0 1px 0 rgba(255,255,255,0.6)",
      },
      animation: {
        "flip-in":  "flipIn  0.35s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards",
        "flip-out": "flipOut 0.35s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards",
        "fade-up":  "fadeUp  0.4s ease forwards",
        "pulse-soft": "pulseSoft 2s ease-in-out infinite",
      },
      keyframes: {
        flipIn: {
          "0%":   { opacity: "0", transform: "rotateX(-8deg) translateY(-8px)" },
          "100%": { opacity: "1", transform: "rotateX(0deg) translateY(0)" },
        },
        flipOut: {
          "0%":   { opacity: "1", transform: "rotateX(0deg) translateY(0)" },
          "100%": { opacity: "0", transform: "rotateX(8deg) translateY(8px)" },
        },
        fadeUp: {
          "0%":   { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        pulseSoft: {
          "0%, 100%": { opacity: "1" },
          "50%":      { opacity: "0.7" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
