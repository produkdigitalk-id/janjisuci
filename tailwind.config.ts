import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#2b2118",
        cream: "#faf6ef",
        blush: "#f3e2d8",
        gold: { DEFAULT: "#b08d57", dark: "#8c6d3f", light: "#e8d9bd" },
        sage: "#7d8c74",
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        script: ["var(--font-script)", "cursive"],
      },
      boxShadow: {
        soft: "0 20px 50px -20px rgba(80, 58, 30, 0.25)",
        card: "0 10px 30px -12px rgba(80, 58, 30, 0.18)",
      },
    },
  },
  plugins: [],
};
export default config;
