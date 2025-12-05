/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        airbnb: {
          red: "#FF385C",
          redDark: "#E61E4D",
          gray: "#717171",
          dark: "#222222",
        },
      },
      boxShadow: {
        airbnb: "0 8px 24px rgba(0,0,0,0.12)",
        airbnbLg: "0 16px 40px rgba(0,0,0,0.18)",
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.5rem",
        "3xl": "2rem",
      },
      animation: {
        fade: "fade .4s ease-in-out",
      },
      keyframes: {
        fade: {
          "0%": { opacity: 0, transform: "translateY(10px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};
