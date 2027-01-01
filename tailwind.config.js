/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        paper: "rgb(var(--paper) / <alpha-value>)",
        surface: "rgb(var(--surface) / <alpha-value>)",
        ink: "rgb(var(--ink) / <alpha-value>)",
        muted: "rgb(var(--muted) / <alpha-value>)",
        line: "rgb(var(--line) / <alpha-value>)",
        accent: "rgb(var(--accent) / <alpha-value>)",
        violet: "rgb(var(--violet) / <alpha-value>)",
        violetOn: "rgb(var(--violet-on) / <alpha-value>)",
        poleA: {
          DEFAULT: "rgb(var(--pole-a) / <alpha-value>)",
          deep: "rgb(var(--pole-a-deep) / <alpha-value>)",
          tint: "rgb(var(--pole-a-tint) / <alpha-value>)",
        },
        poleB: {
          DEFAULT: "rgb(var(--pole-b) / <alpha-value>)",
          deep: "rgb(var(--pole-b-deep) / <alpha-value>)",
          tint: "rgb(var(--pole-b-tint) / <alpha-value>)",
        },
      },
      fontFamily: {
        sans: [
          '"NKDuy Mono"',
          '"Helvetica Neue"',
          "Helvetica",
          '"Inter"',
          '"Nimbus Sans"',
          "Arial",
          '"Liberation Sans"',
          "sans-serif",
        ],
        mono: [
          '"NKDuy Mono"',
          '"SF Mono"',
          "ui-monospace",
          "Menlo",
          "Consolas",
          "monospace",
        ],
      },
      // Швейцарская типографика: без скруглений
      borderRadius: {
        none: "0",
        sm: "0",
        DEFAULT: "0",
        md: "0",
        lg: "0",
        xl: "0",
        "2xl": "0",
        "3xl": "0",
        full: "0",
      },
      boxShadow: {
        card: "none",
        float: "none",
        hard: "6px 6px 0 0 rgb(var(--ink) / 1)",
      },
      letterSpacing: {
        tightest: "-0.045em",
        swiss: "-0.02em",
        wide2: "0.18em",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(14px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slideIn: {
          "0%": { opacity: "0", transform: "translateX(-18px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
      },
      animation: {
        fadeUp: "fadeUp 0.3s steps(6, end) both",
        slideIn: "slideIn 0.28s ease-out both",
      },
    },
  },
  plugins: [],
};
