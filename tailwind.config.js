/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#E5F1FF",
          100: "#CCE4FF",
          200: "#99C9FF",
          300: "#66ADFF",
          400: "#3392FF",
          500: "#0072CE",
          600: "#005BAB",
          700: "#004581",
          800: "#002E56",
          900: "#00172B",
          DEFAULT: "#0072CE",
        },
        secondary: {
          DEFAULT: "#003B5C",
        },
        accent: {
          DEFAULT: "#38B44A",
        },
        navy: "#003B5C",
      },
      backgroundImage: {
        "brand-gradient": "linear-gradient(135deg, #0072CE 0%, #38B44A 100%)",
      },
    },
  },
  plugins: [],
};

