import { defineStyles } from "vaporcss";
import { theme } from "../design/theme";

export const fields = defineStyles({
  guardrayl: { background: theme.color.guardrayl },
  polyph: { background: theme.color.polyph },
  vaporcss: { background: theme.color.vaporcss },
});

export const styles = defineStyles({
  panels: {
    display: "grid",
    "@media (min-width: 800px)": { gridTemplateColumns: "repeat(3, 1fr)" },
  },
  panel: {
    color: theme.color.ink,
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
    width: "100%",
    height: "5.5rem",
    objectFit: "contain",
    transition: "transform 250ms ease-out",
    "@media (min-width: 800px)": { height: "clamp(11rem, 19vw, 17rem)" },
    "@media (prefers-reduced-motion: reduce)": { transition: "none" },
  },
  panelName: { fontSize: "clamp(1.6rem, 2.6vw, 2.1rem)" },
  panelText: {
    margin: "0.4rem 0 0",
    // Room for two lines, so that the names line up when one tagline is short.
    "@media (min-width: 800px)": { minHeight: "3.2em" },
  },
  header: {
    display: "grid",
    gap: "2rem",
    alignItems: "center",
    paddingBlock: "clamp(2.5rem, 6vw, 5rem)",
    "@media (min-width: 800px)": { gridTemplateColumns: "1fr auto" },
  },
  headerMark: {
    height: "clamp(6rem, 22vw, 15rem)",
    "@media (max-width: 799px)": { order: -1 },
  },
  tagline: { fontSize: "1.3rem", margin: "0.9rem 0 0", maxWidth: "34rem" },
  facts: { display: "flex", flexWrap: "wrap", columnGap: "1.75rem", marginTop: "1.25rem" },
  fact: { color: theme.color.ink, paddingBlock: "0.6rem" },
  body: { maxWidth: "46rem", marginInline: "auto", paddingInline: "1.25rem", paddingBlock: "3rem 4rem" },
  related: { marginTop: "3rem" },
  relatedTitle: { fontSize: "1.75rem", marginBottom: "1.25rem" },
});
