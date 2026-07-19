import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ["var(--font-serif)", "serif"], // Marcellus/Cormorant
        sans: ["var(--font-sans)", "sans-serif"], // Poppins
      },
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        royal: {
          lightBg: "#FAF7F2",   // Ivory Background
          whiteCard: "#FFFFFF", // Crisp Card elements
          gold: "#B38E5D",      // Warm Brass/Gold
          goldLight: "#D5B990", // Softer highlight gold
          charcoal: "#1F1A17",  // High-end dark typography
          mutedGray: "#8A8480", // Secondary labels
          borderGray: "#EBE5DF" // Gentle card separators
        },
      },
      backgroundImage: {
        "gold-gradient": "linear-gradient(135deg, #B38E5D 0%, #9B7C4C 100%)",
        "soft-gradient": "linear-gradient(180deg, #FFFFFF 0%, #FAF7F2 100%)",
      },
    },
  },
  plugins: [],
};
export default config;