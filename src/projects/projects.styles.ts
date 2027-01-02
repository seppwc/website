import { defineKeyframes, defineStyles } from "vaporcss";
import { theme } from "../design/theme";

export const fields = defineStyles({
  guardrayl: { background: theme.color.guardraylField },
  polyph: { background: theme.color.polyphField },
  vaporcss: { background: theme.color.vaporcssField },
});

const arrive = defineKeyframes({
  from: { transform: "translateY(2.5rem) scale(0.7)", opacity: 0 },
  to: { transform: "none", opacity: 1 },
});

export const styles = defineStyles({
  panels: {
    display: "grid",
    "@media (min-width: 800px)": { gridTemplateColumns: "repeat(3, 1fr)" },
  },
  panel: {
    color: theme.color.onField,
    textDecoration: "none",
    display: "grid",
    gridTemplateColumns: "5.5rem 1fr",
    alignItems: "center",
    gap: "1.5rem",
    padding: "1.75rem 1.25rem",
    "@media (min-width: 800px)": {
      gridTemplateColumns: "1fr",
      gridTemplateRows: "1fr auto",
      gap: "2.25rem",
      padding: "clamp(2.5rem, 5vw, 4.5rem) 2rem 2.25rem",
    },
  },
  panelMark: {
    display: "block",
    height: "5.5rem",
    animation: `${arrive} 600ms cubic-bezier(0.3, 1.5, 0.5, 1) backwards`,
    "@media (min-width: 800px)": { height: "clamp(11rem, 19vw, 17rem)" },
  },
  panelName: { fontSize: "clamp(1.6rem, 2.6vw, 2.1rem)" },
  panelText: {
    margin: "0.4rem 0 0",
    // Room for two lines, so that the names line up when one tagline is short.
    "@media (min-width: 800px)": { minHeight: "3.2em" },
  },
  header: {
    color: theme.color.onField,
    display: "grid",
    gap: "2rem",
    alignItems: "center",
    paddingBlock: "clamp(2.5rem, 6vw, 5rem)",
    "@media (min-width: 800px)": { gridTemplateColumns: "1fr auto" },
  },
  headerMark: {
    display: "block",
    width: "clamp(6rem, 22vw, 15rem)",
    height: "clamp(6rem, 22vw, 15rem)",
    touchAction: "manipulation",
    "@media (max-width: 799px)": { order: -1 },
  },
  tagline: { fontSize: "1.3rem", margin: "0.9rem 0 0", maxWidth: "34rem" },
  facts: { display: "flex", flexWrap: "wrap", columnGap: "1.75rem", marginTop: "1.25rem" },
  fact: { color: theme.color.onField, paddingBlock: "0.6rem" },
  body: { maxWidth: "46rem", marginInline: "auto", paddingInline: "1.25rem", paddingBlock: "3rem 4rem" },
  related: { marginTop: "3rem" },
  relatedTitle: { fontSize: "1.75rem", marginBottom: "1.25rem" },
});
