/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        border: "hsl(var(--border, 240 5.9% 90%))",
        background: "hsl(var(--background, 240 10% 3.9%))",
        foreground: "hsl(var(--foreground, 0 0% 98%))",
        card: {
          DEFAULT: "hsl(var(--card, 240 10% 3.9%))",
          foreground: "hsl(var(--card-foreground, 0 0% 98%))",
        },
      },
      keyframes: {
        "dialog-slide-up": {
          "0%": { opacity: "0", transform: "translateY(24px) scale(0.98)" },
          "100%": { opacity: "1", transform: "translateY(0) scale(1)" },
        },
        "overlay-fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
      },
      animation: {
        "dialog-slide-up": "dialog-slide-up 0.25s cubic-bezier(0.16, 1, 0.3, 1)",
        "overlay-fade-in": "overlay-fade-in 0.2s ease-out",
      },
    },
  },
  plugins: [],
}
