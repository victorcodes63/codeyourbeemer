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
        // BMW M Performance Primary Colors
        "m-blue": "#0066B1",
        "m-light-blue": "#00AEEF",
        "m-cyan": "#00AEEF",
        "m-red": "#ED1C24",
        
        // Neutrals (UI Foundation)
        "carbon-black": "#0A0A0C",
        "graphite-grey": "#1B1D21",
        "stealth-grey": "#2C2F36",
        "pearl-white": "#F5F5F7",
        "metallic-silver": "#C8CCD4",
        
        // Accents (Subtle Glow Animations)
        "electric-blue": "#009BFF",
        "turbo-red": "#FF304F",
        "cool-cyan": "#47D7FD",
      },
      fontFamily: {
        sans: [
          "Instrument Sans",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "Roboto",
          "sans-serif",
        ],
      },
      fontWeight: {
        thin: "100",
        extralight: "200",
        light: "300",
        normal: "400",
        medium: "500",
        semibold: "600",
        bold: "700",
        extrabold: "800",
        black: "900",
      },
      fontSize: {
        "heading": ["92px", "1em"],
        "display": ["clamp(3rem, 8vw, 6rem)", { lineHeight: "1.05", letterSpacing: "-0.02em" }],
      },
      letterSpacing: {
        tighter: "-0.05em",
        tight: "-0.025em",
        normal: "0",
        wide: "0.025em",
        wider: "0.05em",
        widest: "0.1em",
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
      perspective: {
        "1000": "1000px",
      },
      animation: {
        "m-stripe": "mStripe 2s ease-in-out",
        "fade-in": "fadeIn 0.6s ease-out",
        "slide-up": "slideUp 0.8s ease-out",
        "glow-pulse": "glowPulse 2s ease-in-out infinite",
      },
      keyframes: {
        mStripe: {
          "0%": { transform: "translateX(-100%)", opacity: "0" },
          "50%": { opacity: "1" },
          "100%": { transform: "translateX(100%)", opacity: "0" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { transform: "translateY(30px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        glowPulse: {
          "0%, 100%": { opacity: "0.5", boxShadow: "0 0 20px rgba(0, 155, 255, 0.3)" },
          "50%": { opacity: "1", boxShadow: "0 0 40px rgba(0, 155, 255, 0.6)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;

