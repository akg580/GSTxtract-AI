/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        navy: {
          900: "#0f172a",
          800: "#1e293b",
          700: "#334155"
        },
        gst: {
          blue: "#0052cc",
          gold: "#d97706",
          tint: "#f4f7fa",
          gray: "#f1f5f9",
        },
        alert: {
          red: "#dc2626",
          orange: "#ea580c"
        }
      },
      fontFamily: {
        display: ["Lexend", "sans-serif"],
        body: ["Inter", "sans-serif"]
      },
      borderRadius: {
        DEFAULT: "2px",
        sm: "1px",
        md: "2px",
        lg: "2px",
        xl: "4px",
        full: "9999px"
      },
      boxShadow: {
        'sharp': '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
        'sharp-lg': '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
      }
    },
  },
  plugins: [],
}