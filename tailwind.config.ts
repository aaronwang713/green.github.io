import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        foundation: {
          green: "#2f5b4f",
          deep: "#17352e",
          sage: "#e7eee9",
          gold: "#b9955b",
          copper: "#c0512f",
          ink: "#1c1a17",
          muted: "#8a817a",
          paper: "#faf7f2",
          mist: "#f4f1eb",
        },
      },
      boxShadow: {
        soft: "0 24px 70px rgba(28, 26, 23, 0.08)",
      },
    },
  },
  plugins: [],
};

export default config;
