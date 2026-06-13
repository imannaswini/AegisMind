/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        abyss: "#050816",
        graphite: "#0b1224",
        "navy-veil": "#101b35",
        "electric-blue": "#3b82f6",
        "cyber-cyan": "#22d3ee",
        "neon-purple": "#8b5cf6",
        "signal-green": "#34d399",
        "signal-amber": "#f59e0b",
        "signal-red": "#f43f5e"
      },
      fontFamily: {
        display: ["Sora", "sans-serif"],
        body: ["Plus Jakarta Sans", "sans-serif"],
        mono: ["Space Grotesk", "sans-serif"]
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(59,130,246,0.24), 0 18px 50px rgba(34,211,238,0.18)",
        cyan: "0 24px 64px rgba(34,211,238,0.18)",
        purple: "0 24px 64px rgba(139,92,246,0.18)"
      },
      backgroundImage: {
        "hero-radial":
          "radial-gradient(circle at 20% 20%, rgba(59,130,246,0.24), transparent 24%), radial-gradient(circle at 80% 0%, rgba(139,92,246,0.18), transparent 28%), radial-gradient(circle at 50% 90%, rgba(34,211,238,0.16), transparent 30%)"
      },
      animation: {
        drift: "drift 20s linear infinite",
        pulseSlow: "pulseSlow 4.5s ease-in-out infinite",
        shimmer: "shimmer 2.6s linear infinite",
        spinSlow: "spin 24s linear infinite",
        float: "float 6s ease-in-out infinite"
      },
      keyframes: {
        drift: {
          "0%": { transform: "translate3d(-2%, 0, 0)" },
          "50%": { transform: "translate3d(2%, 2%, 0)" },
          "100%": { transform: "translate3d(-2%, 0, 0)" }
        },
        pulseSlow: {
          "0%, 100%": { opacity: "0.45", transform: "scale(1)" },
          "50%": { opacity: "0.9", transform: "scale(1.04)" }
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" }
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" }
        }
      }
    }
  },
  plugins: []
};
