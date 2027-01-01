import { defineKeyframes, defineStyles } from "vaporcss";
import { theme } from "../design/theme";

const drift = defineKeyframes({
  from: { transform: "translateY(-1.1rem)" },
  to: { transform: "translateY(1.1rem)" },
});

export const styles = defineStyles({
  field: {
    position: "fixed",
    inset: 0,
    zIndex: -1,
    overflow: "hidden",
    pointerEvents: "none",
  },
  watermark: {
    position: "absolute",
    display: "block",
    aspectRatio: "1",
    transition: "translate 500ms ease-out",
    translate:
      "calc(var(--pointer-x, 0) * var(--depth)) calc(var(--pointer-y, 0) * var(--depth))",
  },
  logo: { opacity: 0.2, "@media (prefers-color-scheme: dark)": { opacity: 0.13 } },
  glyph: {
    fontFamily: theme.font.display,
    fontWeight: 700,
    lineHeight: 1,
    color: theme.color.ink,
    opacity: 0.05,
    whiteSpace: "nowrap",
  },
  drifting: {
    display: "block",
    height: "100%",
    animation: `${drift} 9s ease-in-out infinite alternate`,
  },
});
