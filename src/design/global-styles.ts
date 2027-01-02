import { defineGlobalStyles } from "vaporcss";
import { theme } from "./theme";

defineGlobalStyles({
  ":root": { colorScheme: "light dark" },
  "@view-transition": { navigation: "auto" },
  "*, *::before, *::after": {
    boxSizing: "border-box",
    minWidth: 0,
    "@media (prefers-reduced-motion: reduce)": {
      animation: "none !important",
      transition: "none !important",
    },
  },
  // Separate from the rule above: a browser without view transitions skips a whole rule.
  "::view-transition-group(*), ::view-transition-old(*), ::view-transition-new(*)": {
    "@media (prefers-reduced-motion: reduce)": { animation: "none !important" },
  },
  body: {
    margin: 0,
    background: theme.color.page,
    color: theme.color.ink,
    fontFamily: theme.font.text,
    fontSize: "17px",
    lineHeight: 1.6,
  },
  "h1, h2, h3": {
    fontFamily: theme.font.display,
    fontWeight: 650,
    lineHeight: 1.1,
    textWrap: "balance",
    margin: 0,
  },
  a: {
    color: theme.color.accentText,
    textDecorationColor: theme.color.accent,
    textDecorationThickness: "2px",
    textUnderlineOffset: "0.18em",
  },
  ":focus-visible": { outline: "3px solid currentColor", outlineOffset: "3px" },
  "img, svg": { display: "block", maxWidth: "100%" },
});
