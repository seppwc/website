import { defineStyles } from "vaporcss";
import { theme } from "../design/theme";

export const page = defineStyles({
  section: { paddingBlock: "clamp(2.5rem, 6vw, 5rem)" },
  title: { fontSize: "clamp(2.25rem, 5.5vw, 3.5rem)" },
  sectionTitle: { fontSize: "clamp(1.75rem, 3.5vw, 2.25rem)" },
  lead: { fontSize: "1.2rem", color: theme.color.quiet, margin: "1rem 0 0", maxWidth: "38rem" },
  leadLink: { color: "inherit" },
  split: {
    display: "grid",
    gap: "1.5rem",
    "@media (min-width: 800px)": { gridTemplateColumns: "1fr 2fr" },
  },
  note: {
    background: theme.color.note,
    borderRadius: "8px",
    padding: "0.8rem 1.1rem",
    maxWidth: "44rem",
  },
});
