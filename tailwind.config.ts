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
        background: "var(--background)",
        foreground: "var(--foreground)",
        royal: {
          dark: "#050505",
          charcoal: "#0F0F0F",
          gold: "#C5A059",
          "gold-light": "#E5C583",
          bronze: "#8C6A30",
        },
      },
      backgroundImage: {
        "gold-gradient": "linear-gradient(135deg, #C5A059 0%, #8C6A30 100%)",
        "dark-gradient": "linear-gradient(180deg, #0A0A0A 0%, #020202 100%)",
      },
    },
  },
  plugins: [],
};
export default config;