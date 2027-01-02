import { defineGlobalStyles } from "vaporcss";

/** The project whose color an element and everything in it uses. */
export type Accent = "guardrayl" | "polyph" | "vaporcss";

/**
 * `--accent` fills areas behind ink text. `--accent-text` is the same hue, for links on
 * the page background. Both are `light-dark(light, dark)`.
 */
defineGlobalStyles({
  '[data-accent="guardrayl"]': {
    "--accent": "light-dark(#ff8bf0, #8a1576)",
    "--accent-text": "light-dark(#a3107f, #ff8bef)",
  },
  '[data-accent="polyph"]': {
    "--accent": "light-dark(#ffd23d, #765000)",
    "--accent-text": "light-dark(#855a00, #ffc94a)",
  },
  '[data-accent="vaporcss"]': {
    "--accent": "light-dark(#5fdde0, #0a5d69)",
    "--accent-text": "light-dark(#00697a, #5fdde0)",
  },
});
