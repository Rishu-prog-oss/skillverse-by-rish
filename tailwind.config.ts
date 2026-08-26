import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg0: "#05060a",
        bg1: "#090c14",
        ink0: "#f2f4f8",
        ink1: "#aab1c4",
        ink2: "#6c7386",
        line: "rgba(255,255,255,0.08)",
        data: "#4fd8ff",
        marketing: "#ff9d5c",
        design: "#b48bff",
        ai: "#5cffc2",
      },
      fontFamily: {
        display: ["var(--font-space)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
        mono: ["var(--font-jetbrains)", "monospace"],
      },
      backdropBlur: {
        xs: "2px",
      },
    },
  },
  plugins: [],
};
export default config;
