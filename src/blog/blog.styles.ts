import { defineStyles } from "vaporcss";
import { theme } from "../design/theme";

export const styles = defineStyles({
  list: { listStyle: "none", margin: 0, padding: 0 },
  item: {
    borderTop: `1px solid ${theme.color.line}`,
    paddingBlock: "1.4rem",
    ":last-child": { borderBottom: `1px solid ${theme.color.line}` },
  },
  itemTitle: { fontSize: "1.5rem" },
  itemLink: {
    color: theme.color.ink,
    textDecoration: "none",
    ":hover": { textDecoration: "underline", textDecorationThickness: "3px" },
  },
  itemText: { margin: "0.45rem 0 0.35rem", maxWidth: "40rem" },
  meta: {
    color: theme.color.quiet,
    fontSize: "0.95rem",
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
    columnGap: "1.1rem",
  },
  project: {
    color: theme.color.quiet,
    display: "inline-flex",
    alignItems: "center",
    gap: "0.4rem",
    textDecoration: "none",
    ":hover": { textDecoration: "underline" },
    "::before": {
      content: '""',
      width: "0.6rem",
      height: "0.6rem",
      borderRadius: "50%",
      background: theme.color.accent,
    },
  },
  article: { maxWidth: "46rem", marginInline: "auto", paddingInline: "1.25rem" },
  header: { paddingBlock: "clamp(2rem, 6vw, 4.5rem) 2.5rem", display: "grid", gap: "1rem" },
  headerText: { margin: 0 },
  end: { paddingBlock: "1rem 4rem" },
});
