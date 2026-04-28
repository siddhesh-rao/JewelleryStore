/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        obsidian: "#090909",
        velvet: "#12100c",
        gold: {
          50: "#fff9e8",
          100: "#fdf0c2",
          200: "#f6d97b",
          300: "#deb254",
          400: "#c8962d",
          500: "#b67f17",
          600: "#8f6212",
          700: "#6a470f",
          800: "#462e0a",
          900: "#271805",
        },
      },
      boxShadow: {
        glow: "0 20px 60px rgba(200, 150, 45, 0.18)",
      },
      backgroundImage: {
        "hero-radial":
          "radial-gradient(circle at top, rgba(200, 150, 45, 0.22), transparent 35%), radial-gradient(circle at 80% 20%, rgba(255, 244, 200, 0.08), transparent 20%)",
      },
      animation: {
        float: "float 8s ease-in-out infinite",
        rise: "rise 0.7s ease-out both",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" },
        },
        rise: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};

