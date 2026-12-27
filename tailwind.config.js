/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#161616",
        coal: "#242424",
        ash: "#5c5c5c",
        mist: "#f3f3f3",
        seat: "#ff5151",
      },
      fontFamily: { sans: ["var(--font-sans)", "system-ui", "sans-serif"] },
      maxWidth: { page: "1200px" },
    },
  },
  plugins: [],
};
