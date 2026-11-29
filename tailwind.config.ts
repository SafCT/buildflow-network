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
        navy: {
          DEFAULT: "#1A3C5E",
          dark: "#0F2540",
          light: "#234d78",
          50: "#EEF4FB",
          100: "#D6E6F5",
          200: "#ADC9E8",
          900: "#0A1A2E",
        },
        orange: {
          DEFAULT: "#F97316",
          hover: "#EA6C0A",
          50: "#FFF7ED",
          100: "#FFEDD5",
          500: "#F97316",
          600: "#EA580C",
        },
        teal: {
          DEFAULT: "#0D9488",
          light: "#14B8A9",
          50: "#F0FDFA",
          100: "#CCFBF1",
          500: "#14B8A9",
          600: "#0D9488",
          700: "#0F766E",
        },
        brand: {
          navy: "#1A3C5E",
          orange: "#F97316",
          teal: "#0D9488",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      borderRadius: {
        DEFAULT: "12px",
        lg: "20px",
      },
      boxShadow: {
        card: "0 4px 24px rgba(26,60,94,0.08)",
        "card-lg": "0 12px 48px rgba(26,60,94,0.15)",
        orange: "0 4px 20px rgba(249,115,22,0.35)",
      },
    },
  },
  plugins: [],
};

export default config;
