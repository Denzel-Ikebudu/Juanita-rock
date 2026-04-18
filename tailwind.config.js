/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,jsx,mdx}",
    "./src/components/**/*.{js,jsx,mdx}",
    "./src/app/**/*.{js,jsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          plum: "var(--brand-plum)",
          sand: "var(--brand-sand)",
          cream: "var(--brand-cream)",
          gold: "var(--brand-gold)",
        },
      },
      fontFamily: {
        serif: "var(--font-heading)",
        sans: "var(--font-body)",
      },
    },
  },
  plugins: [],
}