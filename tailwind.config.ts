import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ivory: {
          50: "#FFFFFF",
          100: "#FDFBF7",
          200: "#F5F2EB",
          300: "#EBE5D8",
          400: "#DCD4C3",
        },
        charcoal: {
          900: "#14171F",
          800: "#1F2430",
          700: "#2B3242",
          600: "#454F65",
          500: "#606C88",
        },
        bronze: {
          100: "#FAF4E8",
          200: "#F2E4C9",
          300: "#D9BE8B",
          400: "#C59B4E",
          500: "#B89243",
          600: "#99742B",
          700: "#75561B",
        }
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Playfair Display", "Georgia", "serif"],
        sans: ["var(--font-sans)", "Plus Jakarta Sans", "Inter", "sans-serif"],
      },
      boxShadow: {
        'luxury-light': '0 20px 40px -15px rgba(20, 23, 31, 0.07)',
        'luxury-hover': '0 25px 50px -12px rgba(184, 146, 67, 0.18)',
        'gold-glow': '0 0 20px -5px rgba(184, 146, 67, 0.3)',
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #D9BE8B 0%, #B89243 50%, #99742B 100%)',
        'light-surface': 'linear-gradient(180deg, #FFFFFF 0%, #F5F2EB 100%)',
      }
    },
  },
  plugins: [],
};

export default config;
