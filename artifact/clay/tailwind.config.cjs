const path = require("path");
/** Tailwind for the standalone artifact: only the game's own UI is scanned. */
module.exports = {
  content: [path.join(__dirname, "../../src/components/clay/**/*.tsx")],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "-apple-system", "Segoe UI", "Roboto", "sans-serif"],
      },
    },
  },
  plugins: [],
};
