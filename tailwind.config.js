export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#14151A",     // page background
        plate: "#1C1E25",   // raised surfaces
        line: "#2C2F38",    // borders
        chalk: "#ECE8E1",   // main text
        steel: "#9097A3",   // secondary text
        brass: "#D9A441",   // single accent
      },
      fontFamily: {
        display: ['"Barlow Condensed"', "Impact", "sans-serif"],
        body: ["Barlow", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
