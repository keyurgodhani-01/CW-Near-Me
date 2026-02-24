/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./*.html",           // root-level HTML files
    "./src/**/*.{html,js}" // any HTML/JS inside /src
  ],
  safelist:[
    "left-0",
    "left-[-100%]"
  ],
  theme: {
    extend: {
      fontFamily: {
        gellix: ['Gellix', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
