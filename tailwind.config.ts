import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["Syne", "sans-serif"],
        body: ["DM Sans", "sans-serif"],
        mono: ["DM Mono", "monospace"],
      },
      colors: {
        surface: {
          DEFAULT: "#e8ecf2",
          raised: "#eef1f6",
        },
        ink: {
          DEFAULT: "#12141a",
          muted: "#5c6370",
          soft: "#8b929e",
        },
        accent: {
          DEFAULT: "#e85d4a",
          deep: "#c94a3a",
        },
      },
      boxShadow: {
        neu: "8px 8px 20px #c5ccd6, -8px -8px 20px #ffffff",
        "neu-sm": "4px 4px 10px #c5ccd6, -4px -4px 10px #ffffff",
        "neu-lg": "12px 12px 28px #c5ccd6, -12px -12px 28px #ffffff",
        "neu-inset":
          "inset 4px 4px 10px #c5ccd6, inset -4px -4px 10px #ffffff",
      },
      animation: {
        "fade-up": "fadeUp 0.7s ease forwards",
        float: "float 8s ease-in-out infinite",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
