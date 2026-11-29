/** Colors come from CSS variables set from src/config.js, so each project keeps its own theme. */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: { extend: { colors: {
    bg: "var(--bg)", ink: "var(--ink)", accent: "var(--accent)", accent2: "var(--accent2)", line: "var(--line)",
  } } },
};
