import { defineGlobalStyles } from "vaporcss";

/** The project whose color an element and everything in it uses. */
export type Accent = "guardrayl" | "polyph" | "vaporcss";

/**
 * `--accent` is for small details, such as lines and dots. `--accent-text` is the same
 * hue with enough contrast for links. Both are `light-dark(light, dark)`.
 */
defineGlobalStyles({
  '[data-accent="guardrayl"]': {
    "--accent": "light-dark(#f03fdc, #ff7bef)",
    "--accent-text": "light-dark(#a3107f, #ff8bef)",
  },
  '[data-accent="polyph"]': {
    "--accent": "light-dark(#ffb52e, #ffc94a)",
    "--accent-text": "light-dark(#855a00, #ffc94a)",
  },
  '[data-accent="vaporcss"]': {
    "--accent": "light-dark(#23bfc6, #35d0d4)",
    "--accent-text": "light-dark(#00697a, #5fdde0)",
  },
});
