import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        bg: {
          deep: "#03050d",
          panel: "#0a0e1f",
          card: "#0d1226",
          edge: "#161b35",
        },
        neon: {
          cyan: "#22d3ee",
          blue: "#3b82f6",
          purple: "#a855f7",
          pink: "#ec4899",
          violet: "#8b5cf6",
          green: "#10b981",
          amber: "#f59e0b",
          red: "#ef4444",
        },
      },
      fontFamily: {
        display: ["var(--font-orbitron)", "Orbitron", "system-ui", "sans-serif"],
        sans: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "monospace"],
      },
      boxShadow: {
        "glow-cyan": "0 0 20px rgba(34, 211, 238, 0.45), 0 0 60px rgba(34, 211, 238, 0.15)",
        "glow-purple": "0 0 20px rgba(168, 85, 247, 0.45), 0 0 60px rgba(168, 85, 247, 0.15)",
        "glow-pink": "0 0 20px rgba(236, 72, 153, 0.4), 0 0 60px rgba(236, 72, 153, 0.12)",
        "glow-soft": "0 0 24px rgba(59, 130, 246, 0.25)",
      },
      backgroundImage: {
        "grid-fade":
          "linear-gradient(180deg, rgba(3,5,13,0) 0%, rgba(3,5,13,0.85) 100%), radial-gradient(circle at 50% 50%, rgba(59,130,246,0.08), transparent 60%)",
        "neon-line":
          "linear-gradient(90deg, transparent, rgba(34,211,238,0.6), rgba(168,85,247,0.6), transparent)",
      },
      animation: {
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "spin-slow": "spin 12s linear infinite",
        "spin-reverse": "spin 18s linear infinite reverse",
        "float": "float 6s ease-in-out infinite",
        "ping-soft": "ping 2.5s cubic-bezier(0, 0, 0.2, 1) infinite",
        "shimmer": "shimmer 2.5s linear infinite",
        "scan": "scan 4s linear infinite",
        "blink": "blink 1.6s steps(2, end) infinite",
        "glow-pulse": "glowPulse 2.4s ease-in-out infinite",
        "scroll-y": "scrollY 30s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-6px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        scan: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100%)" },
        },
        blink: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.25" },
        },
        glowPulse: {
          "0%, 100%": { boxShadow: "0 0 12px rgba(34,211,238,0.35)" },
          "50%": { boxShadow: "0 0 28px rgba(168,85,247,0.55)" },
        },
        scrollY: {
          "0%": { transform: "translateY(0%)" },
          "100%": { transform: "translateY(-50%)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
