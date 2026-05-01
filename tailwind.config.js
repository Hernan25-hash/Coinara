export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],

  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },

      colors: {
        primary: "#8b5cf6",
        secondary: "#a78bfa",

        dark: "#0b0f17",
        card: "#111827",

        // ✨ added for better theme control
        lightBg: "#ffffff",
        lightCard: "#f8fafc",
      },

      boxShadow: {
        glow: "0 0 20px rgba(139, 92, 246, 0.5)",
        glowStrong: "0 0 40px rgba(139, 92, 246, 0.9)",
      },

      backgroundImage: {
        "violet-gradient":
          "radial-gradient(circle at top, rgba(139,92,246,0.35), transparent 60%)",
      },

      animation: {
        glow: "glow 2s ease-in-out infinite",
        fade: "fade 0.3s ease-in-out",
      },

      keyframes: {
        glow: {
          "0%, 100%": { opacity: "0.6" },
          "50%": { opacity: "1" },
        },

        // ✨ added smooth UI transition support
        fade: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
      },
    },
  },

  plugins: [],
};
