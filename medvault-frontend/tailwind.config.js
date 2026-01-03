/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brandBlue: {
          50: "#f2f9ff",
          100: "#e6f3ff",
          200: "#bfe6ff",
          500: "#1e90ff",
          600: "#1673d6",
        },
      },
    },
  },
  plugins: [],
};
