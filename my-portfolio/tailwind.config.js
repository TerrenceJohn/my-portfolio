/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      colors: {
        primary: {
          blue: "#3B82F6",
          light: "#60A5FA",
        },
        dark: {
          bg: "#0A0A0A",
          card: "#1A1A1A",
          lighter: "#2A2A2A",
        },
      },
    },
  },
  plugins: [],
};
