/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#E8EEED",
          100: "#D1DDDB",
          200: "#A3BBB8",
          300: "#759994",
          400: "#477771",
          500: "#1A554F",
          600: "#13423D",
          700: "#0F332F",
          800: "#0B2523",
          900: "#091816",
          DEFAULT: "#091816",
        },
        secondary: {
          DEFAULT: "#0F332F",
        },
        accent: {
          DEFAULT: "#091816",
        },
        navy: "#091816",
      },
      backgroundImage: {
        "brand-gradient": "linear-gradient(135deg, #13423D 0%, #091816 100%)",
      },
    },
  },
  plugins: [],
};
