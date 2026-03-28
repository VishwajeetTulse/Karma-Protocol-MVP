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
        karma: {
          bg: "#06060B",
          surface: "#0D0D15",
          card: "#12121E",
          border: "#1E1E32",
          "border-light": "#2A2A45",
          text: "#E8E8F0",
          "text-muted": "#8888A8",
          bull: "#10B981",
          "bull-light": "#34D399",
          "bull-dim": "#065F46",
          bear: "#F43F5E",
          "bear-light": "#FB7185",
          "bear-dim": "#881337",
          accent: "#7C3AED",
          "accent-light": "#A78BFA",
          "accent-dim": "#4C1D95",
          gold: "#F59E0B",
          silver: "#94A3B8",
          bronze: "#D97706",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "karma-glow":
          "radial-gradient(ellipse at 50% 0%, rgba(124, 58, 237, 0.15) 0%, transparent 50%)",
        "karma-glow-bull":
          "radial-gradient(ellipse at 30% 50%, rgba(16, 185, 129, 0.08) 0%, transparent 40%)",
        "karma-glow-bear":
          "radial-gradient(ellipse at 70% 50%, rgba(244, 63, 94, 0.08) 0%, transparent 40%)",
      },
      animation: {
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "fade-in": "fadeIn 0.6s ease-out",
        "slide-up": "slideUp 0.6s ease-out",
        "glow-pulse": "glowPulse 3s ease-in-out infinite",
        float: "float 6s ease-in-out infinite",
        "spin-slow": "spin 20s linear infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        glowPulse: {
          "0%, 100%": { opacity: "0.4" },
          "50%": { opacity: "1" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
