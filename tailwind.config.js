
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#09090F",
        surface: "#11111B",
        card: "#171725",
        primary: "#8B5CF6",
        accent: "#A78BFA",
        warning: "#F59E0B",
        danger: "#EF4444",
        success: "#10B981",
      },
    },
  },
  plugins: [],
};