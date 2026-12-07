import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#08070B",
          900: "#0C0B10",
          800: "#121118",
          700: "#1A1922",
        },
        fog: {
          DEFAULT: "#EDEBF5",
          muted: "#A19EB0",
          dim: "#6E6B7D",
        },
        aura: {
          violet: "#A78BFA",
          brand: "#7C5CFF",
          pink: "#F472B6",
          amber: "#FDBA74",
          mint: "#5EEAD4",
        },
      },
      fontFamily: {
        sans: ['"Geist"', "ui-sans-serif", "system-ui", "sans-serif"],
        serif: ['"Instrument Serif"', "ui-serif", "Georgia", "serif"],
        mono: ['"Geist Mono"', "ui-monospace", "SFMono-Regular", "monospace"],
        hand: ['"Caveat"', "cursive"],
      },
      letterSpacing: {
        tightest: "-0.045em",
      },
      keyframes: {
        drift: {
          "0%, 100%": { transform: "translate3d(0,0,0) scale(1)" },
          "33%": { transform: "translate3d(6%,-4%,0) scale(1.08)" },
          "66%": { transform: "translate3d(-5%,5%,0) scale(0.95)" },
        },
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
        ping: {
          "75%, 100%": { transform: "scale(2.2)", opacity: "0" },
        },
        blink: {
          "0%, 49%": { opacity: "1" },
          "50%, 100%": { opacity: "0" },
        },
        shimmer: {
          from: { backgroundPosition: "0% 50%" },
          to: { backgroundPosition: "200% 50%" },
        },
      },
      animation: {
        drift: "drift 22s ease-in-out infinite",
        "drift-slow": "drift 30s ease-in-out infinite reverse",
        marquee: "marquee 40s linear infinite",
        ping: "ping 1.6s cubic-bezier(0,0,0.2,1) infinite",
        blink: "blink 1s step-end infinite",
        shimmer: "shimmer 6s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
