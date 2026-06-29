/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        sidebar: "#0F1F1A",
        "sidebar-hover": "#1A2F2A",
        "sidebar-active": "#1D3330",
        "sidebar-text": "#A8C4B8",
        canvas: "#FAF7F1",
        accent: "#E8973A",
        "accent-hover": "#D4862F",
        "soft-border": "#ECE6DA",
        muted: "#9B8E7A",
      },
      fontFamily: {
        heading: ["'Space Grotesk'", "sans-serif"],
        body: ["'Inter'", "sans-serif"],
      },
      borderRadius: {
        card: "16px",
      },
      boxShadow: {
        card: "0 1px 3px 0 rgba(15,31,26,0.06), 0 1px 2px -1px rgba(15,31,26,0.06)",
        "card-hover": "0 4px 12px 0 rgba(15,31,26,0.10)",
      },
    },
  },
  plugins: [],
};

