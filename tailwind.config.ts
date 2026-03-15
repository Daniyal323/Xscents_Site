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
        ivory: "var(--ivory)",
        pearl: "var(--pearl)",
        gold: "var(--xscents-gold)",
        charcoal: "var(--xscents-charcoal)",
        bronze: "var(--xscents-bronze)",
        xscents: {
          black: "#0a0a0b",
          charcoal: "#121214",
          smoke: "#1a1a1c",
          cream: "#fbfaf8",
          ivory: "var(--ivory)",
          gold: "var(--xscents-gold)",
          amber: "#d4af37",
          bronze: "var(--xscents-bronze)",
          pearl: "var(--pearl)",
        },
      },
      fontFamily: {
        display: ["var(--font-playfair)", "serif"],
        body: ["var(--font-outfit)", "sans-serif"],
      },
      animation: {
        "float": "float 8s ease-in-out infinite",
        "pulse-soft": "pulse-soft 3s ease-in-out infinite",
        "shimmer": "shimmer 2s linear infinite",
        "marquee": "marquee 25s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0) rotate(0deg)" },
          "50%": { transform: "translateY(-20px) rotate(5deg)" },
        },
        "pulse-soft": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.7" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "text-reveal": {
          "0%": { opacity: "0", transform: "translateY(100%)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "shine": {
          "0%": { left: "-100%" },
          "100%": { left: "100%" },
        },
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-mesh": "radial-gradient(at 40% 20%, var(--tw-gradient-stops)), radial-gradient(at 80% 0%, var(--tw-gradient-stops)), radial-gradient(at 0% 50%, var(--tw-gradient-stops))",
      },
    },
  },
  plugins: [],
};

export default config;
