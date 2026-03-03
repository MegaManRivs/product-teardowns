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
        bg: "#0d0d0d",
        bg2: "#141414",
        bg3: "#1c1c1c",
        border: "#242424",
        border2: "#2e2e2e",
        parchment: "#f2f0eb",
        muted: "#9e9b94",
        faint: "#5a5853",
        amber: "#e8a030",
        emerald: "#4caf6e",
        crimson: "#e05c5c",
        cobalt: "#5b8dee",
      },
    },
  },
  plugins: [],
};
export default config;
