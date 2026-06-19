/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "Avenir Next", "Segoe UI", "Arial", "sans-serif"],
        display: ["Fraunces", "Georgia", "serif"],
      },
      colors: {
        ink: "#151513",
        graphite: "#2b2a27",
        clay: "#b76d4a",
        stone: "#d8d2c8",
        linen: "#f6f2ea",
        moss: "#58624a",
        brass: "#c9a86a",
      },
      boxShadow: {
        soft: "0 24px 80px rgba(21, 21, 19, 0.12)",
      },
    },
  },
  plugins: [],
};
