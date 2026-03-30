/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        ocean: {
          50: "#e6f6f9",
          100: "#b3e5ed",
          200: "#80d4e1",
          300: "#4dc3d5",
          400: "#26b7cc",
          500: "#00abc3",
          600: "#008fa3",
          700: "#007383",
          800: "#005763",
          900: "#0a2e3d",
          950: "#061c27",
        },
      },
      fontFamily: {
        sans: ['"Inter"', "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

