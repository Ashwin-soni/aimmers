/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx}", "./components/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#161616",
        brand: { DEFAULT: "#6D5BD0", dark: "#3B2F8F", soft: "#ECE8FF" },
        teal: { DEFAULT: "#4E7A00", soft: "#E6F4C2" },
        sun: { DEFAULT: "#D8F36A", soft: "#F1FACB" },
        lav: { DEFAULT: "#B4A7F5", soft: "#ECE8FF" },
        mist: "#EFEFEA",
        panel: "rgb(var(--panel) / <alpha-value>)",
        card: "rgb(var(--card) / <alpha-value>)",
        row: "rgb(var(--row) / <alpha-value>)",
        fg: "rgb(var(--fg) / <alpha-value>)",
        shell: "rgb(var(--shell) / <alpha-value>)",
        darkcard: "rgb(var(--darkcard) / <alpha-value>)",
        pill: "rgb(var(--pill) / <alpha-value>)",
        pilltext: "rgb(var(--pilltext) / <alpha-value>)",
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      maxWidth: { container: "80rem" },
      keyframes: {
        marquee: { from: { transform: "translateX(0)" }, to: { transform: "translateX(-50%)" } },
        floaty: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-8px)" } },
      },
      animation: {
        marquee: "marquee 40s linear infinite",
        "marquee-slow": "marquee 70s linear infinite",
        floaty: "floaty 5s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
