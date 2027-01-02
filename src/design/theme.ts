/**
 * These are plain constants, because VaporCSS 0.6.0 cannot read a `defineTheme`
 * theme from another file. Each color is `light-dark(light, dark)`, so it follows the
 * visitor's system setting. Every accent comes from a project logo.
 */
export const theme = {
  color: {
    page: "light-dark(#ffffff, #171017)",
    ink: "light-dark(#21131f, #f8f0f6)",
    quiet: "light-dark(#6a5a67, #b9a8b5)",
    line: "light-dark(#e6dce3, #3b2d39)",
    /** The accent of the nearest `data-accent` element, set in `accents.ts`. */
    accent: "var(--accent)",
    accentText: "var(--accent-text)",
    code: "#21131f",
    inlineCode: "light-dark(#f6eef4, #2b1f2a)",
    /** Deep in light mode too, because the logos are drawn in the accents themselves. */
    onField: "#fff8fd",
    guardraylField: "#5c0f50",
    polyphField: "#5a3c00",
    vaporcssField: "#06505c",
    note: "light-dark(#ffeaa3, #3b2b08)",
  },
  font: {
    display: "'Gabarito Variable', 'Trebuchet MS', sans-serif",
    text: "'Figtree Variable', system-ui, sans-serif",
    code: "'JetBrains Mono Variable', ui-monospace, monospace",
  },
};
