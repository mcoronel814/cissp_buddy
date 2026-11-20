/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "var(--bg)",
        panel: "var(--panel)",
        raised: "var(--raised)",
        line: "var(--line)",
        text: "var(--text)",
        muted: "var(--muted)",
        green: "var(--green)",
        cyan: "var(--cyan)",
        amber: "var(--amber)",
        wrong: "var(--wrong)",
        on: "var(--on-accent)",
      },
      fontFamily: {
        sans: [
          '"JetBrains Mono"',
          '"Cascadia Code"',
          '"Fira Code"',
          "Consolas",
          "ui-monospace",
          "monospace",
        ],
        mono: [
          '"JetBrains Mono"',
          '"Cascadia Code"',
          '"Fira Code"',
          "Consolas",
          "ui-monospace",
          "monospace",
        ],
      },
      boxShadow: {
        inset: "inset 0 0 0 1px var(--line)",
      },
    },
  },
  plugins: [],
};
