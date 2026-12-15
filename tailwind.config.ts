import type { Config } from "tailwindcss";

// Colors read CSS variables, so switching a theme recolors the whole site.
const v = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: {
          950: v("navy-950"),
          900: v("navy-900"),
          800: v("navy-800"),
          700: v("navy-700"),
        },
        accent: {
          purple: v("accent-purple"),
          violet: v("accent-violet"),
          blue: v("accent-blue"),
          cyan: v("accent-cyan"),
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "brand-gradient":
          "linear-gradient(135deg, rgb(var(--accent-purple)) 0%, rgb(var(--accent-blue)) 100%)",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-18px)" },
        },
      },
      animation: {
        float: "float 9s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;