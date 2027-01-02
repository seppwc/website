import { defineKeyframes, defineStyles } from "vaporcss";
import { theme } from "../design/theme";

const draw = defineKeyframes({
  from: { strokeDasharray: "1", strokeDashoffset: "1" },
  to: { strokeDasharray: "1", strokeDashoffset: "0" },
});

export const styles = defineStyles({
  body: { minHeight: "100dvh", display: "flex", flexDirection: "column" },
  main: { flexGrow: 1 },
  skip: {
    position: "absolute",
    left: "-9999px",
    ":focus": { left: "1rem", top: "1rem", background: theme.color.page, padding: "0.75rem 1rem", zIndex: 1 },
  },
  stripe: { display: "flex", height: "5px" },
  stripePart: { flexGrow: 1, background: theme.color.accent },
  bar: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "space-between",
    alignItems: "center",
    columnGap: "0.9rem",
    paddingBlock: "0.9rem",
  },
  gutter: { paddingInline: "max(1.25rem, calc((100vw - 1240px) / 2), 4vw)" },
  name: {
    display: "inline-flex",
    alignItems: "center",
    gap: "0.55rem",
    fontFamily: theme.font.display,
    fontWeight: 700,
    fontSize: "1.4rem",
    color: theme.color.ink,
    textDecoration: "none",
    paddingBlock: "0.5rem",
  },
  logo: {
    width: "2.25rem",
    height: "2.25rem",
    // The box is one line, so the pen can draw it again in one go.
    ":is(a:hover, a:focus-visible) > & [data-pen-line]": { animation: `${draw} 1600ms ease-in-out` },
  },
  nav: { display: "flex", flexWrap: "wrap", columnGap: "clamp(1.1rem, 5vw, 1.75rem)" },
  navLink: {
    color: theme.color.ink,
    textDecoration: "none",
    paddingBlock: "0.6rem",
    ":hover": { textDecoration: "underline" },
    '&[aria-current="page"]': { textDecoration: "underline", textDecorationThickness: "3px" },
  },
  footer: { borderTop: `1px solid ${theme.color.line}`, color: theme.color.quiet },
});
