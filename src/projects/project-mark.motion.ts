import { defineGlobalStyles, defineKeyframes } from "vaporcss";

/**
 * Each logo moves like its project: the Guardrayl facets come apart and hold,
 * Polyph hops, and the tips of VaporCSS drift off. The parts are marked with
 * `data-part` in the SVG files, and move when a parent with `data-play` is
 * hovered or focused.
 */
const scatter = defineKeyframes({
  "0%, 100%": { transform: "none" },
  "35%, 50%": { transform: "translate(var(--x), var(--y))" },
});

const hop = defineKeyframes({
  "0%, 100%": { transform: "none" },
  "20%": { transform: "scale(1.12, 0.84)" },
  "50%": { transform: "translateY(-16%) scale(0.95, 1.06) rotate(-7deg)" },
  "78%": { transform: "scale(1.07, 0.92)" },
});

const evaporate = defineKeyframes({
  "0%": { transform: "none", opacity: 1 },
  "50%": { transform: "translateY(-12%) scale(1.15)", opacity: 0 },
  "51%": { transform: "translateY(8%) scale(0.7)", opacity: 0 },
  "100%": { transform: "none", opacity: 1 },
});

const fade = defineKeyframes({
  "0%, 100%": { opacity: 1 },
  "20%, 70%": { opacity: 0 },
});

defineGlobalStyles({
  "[data-part]": { transformBox: "fill-box", transformOrigin: "50% 100%" },
  "svg:has([data-part])": { overflow: "visible", width: "100%", height: "100%" },
  ":is([data-play]:hover, [data-play]:focus-visible) [data-part='facet']": {
    animation: `${scatter} 900ms cubic-bezier(0.3, 1.4, 0.5, 1)`,
  },
  ":is([data-play]:hover, [data-play]:focus-visible) [data-part='shade']": {
    animation: `${fade} 900ms ease`,
  },
  ":is([data-play]:hover, [data-play]:focus-visible) [data-part='letter']": {
    animation: `${hop} 700ms ease-in-out`,
  },
  ":is([data-play]:hover, [data-play]:focus-visible) [data-part='puff']": {
    animation: `${evaporate} 1400ms ease-in-out`,
  },
});
