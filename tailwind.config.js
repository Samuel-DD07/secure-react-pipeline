/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: ["./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        // Semantic tokens driven by CSS variables (see globals.css).
        bg: "rgb(var(--bg) / <alpha-value>)",
        surface: "rgb(var(--surface) / <alpha-value>)",
        "surface-2": "rgb(var(--surface-2) / <alpha-value>)",
        border: "rgb(var(--border) / <alpha-value>)",
        fg: "rgb(var(--fg) / <alpha-value>)",
        muted: "rgb(var(--muted) / <alpha-value>)",
        accent: {
          // The signal colour: fills, rules, glow, focus ring. Identical in
          // both themes - it is the brand constant.
          DEFAULT: "rgb(var(--accent) / <alpha-value>)",
          // Text/icons sitting ON an accent fill. 16.8:1 against the signal.
          ink: "rgb(var(--accent-ink) / <alpha-value>)",
          // The accent rendered AS text on bg/surface. Per-theme, because the
          // signal itself is far too light to read on paper.
          text: "rgb(var(--accent-text) / <alpha-value>)",
        },
      },
      fontFamily: {
        sans: ["var(--font-display)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      maxWidth: {
        container: "1440px",
      },
      letterSpacing: {
        hud: "0.18em",
        display: "-0.03em",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        // The marquee track holds two identical halves; -50% lands exactly on
        // the seam, so the loop has no visible reset.
        marquee: {
          "0%": { transform: "translate3d(0,0,0)" },
          "100%": { transform: "translate3d(-50%,0,0)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.5s ease-out both",
        marquee: "marquee 40s linear infinite",
      },
    },
  },
  plugins: [],
};
