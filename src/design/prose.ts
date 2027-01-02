import { defineGlobalStyles } from "vaporcss";
import { theme } from "./theme";

/** Styles for rendered Markdown, whose elements cannot carry class names. */
defineGlobalStyles({
  ".prose > *": { marginBlock: "0 1.25em" },
  ".prose h2": { fontSize: "1.75rem", marginBlock: "2em 0.6em" },
  ".prose h3": { fontSize: "1.3rem", marginBlock: "1.8em 0.5em" },
  ".prose li + li": { marginTop: "0.4em" },
  ".prose img": { height: "auto", borderRadius: "10px" },
  ".prose blockquote": {
    marginInline: 0,
    paddingInline: "1.5rem",
    borderInlineStart: `4px solid ${theme.color.accent}`,
    fontFamily: theme.font.display,
    fontSize: "1.3rem",
    lineHeight: 1.4,
  },
  ".prose :not(pre) > code": {
    background: theme.color.inlineCode,
    padding: "0.15em 0.4em",
    borderRadius: "5px",
    overflowWrap: "anywhere",
  },
  ".prose code": { fontFamily: theme.font.code, fontSize: "0.88em" },
  ".prose pre.astro-code": {
    backgroundColor: `${theme.color.code} !important`,
    padding: "1.25rem 1.4rem",
    borderRadius: "12px",
    overflowX: "auto",
    lineHeight: 1.65,
    marginBlock: "1.75em",
  },
  ".prose table": { display: "block", overflowX: "auto", borderCollapse: "collapse" },
  ".prose th, .prose td": {
    textAlign: "start",
    verticalAlign: "top",
    // On a phone, a wide table scrolls sideways instead of squeezing its columns.
    minWidth: "8.5rem",
    padding: "0.55rem 1.25rem 0.55rem 0",
    borderBottom: `1px solid ${theme.color.line}`,
  },
});
