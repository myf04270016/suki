import type { Config } from "tailwindcss";
import typography from "@tailwindcss/typography";

const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#111111",
        paper: "#f7f7f4",
        line: "rgba(0,0,0,0.08)"
      },
      boxShadow: {
        soft: "0 24px 80px rgba(0,0,0,0.08)"
      }
    }
  },
  plugins: [typography]
};

export default config;
