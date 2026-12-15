/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        hero: "#f5f5f3",
        ink: "#111315",
        cream: "#f5f5f3"
      },
      fontFamily: {
        figtree: ["var(--font-figtree)", "sans-serif"],
        jakarta: ["var(--font-figtree)", "sans-serif"],
        manrope: ["var(--font-figtree)", "sans-serif"]
      }
    }
  },
  plugins: []
};
