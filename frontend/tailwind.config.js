/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#1d2822",
        muted: "#768078",
        canvas: "#f7f8f5",
        brand: "#246b4b",
        lime: "#d4ed72",
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 12px 40px rgba(30, 48, 37, .07)",
      },
    },
  },
  plugins: [],
};
