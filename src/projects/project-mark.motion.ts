import { defineGlobalStyles, defineKeyframes } from "vaporcss";

/**
 * Each logo moves like its project: the Guardrayl facets come apart and hold,
 * Polyph rolls up like tape and back out, and the tips of VaporCSS drift off. The parts are marked with
 * `data-part` in the SVG files, and move when a parent with `data-play` is
 * hovered or focused.
 */
const scatter = defineKeyframes({
  "0%, 100%": { transform: "none" },
  "35%, 50%": { transform: "translate(var(--x), var(--y))" },
});

/** How far the strip of the Polyph logo moves along its path: the whole stem, then half a turn. */
const ROLL_LENGTH = 384;

/** The gap starts this far ahead of the strip, as in `polyph.svg`. */
const GAP_LEAD = 7;

const roll = defineKeyframes({
  "0%, 100%": { strokeDashoffset: "0" },
  "48%, 54%": { strokeDashoffset: `${-ROLL_LENGTH}` },
});

const rollGap = defineKeyframes({
  "0%, 100%": { strokeDashoffset: `${GAP_LEAD}` },
  "48%, 54%": { strokeDashoffset: `${GAP_LEAD - ROLL_LENGTH}` },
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
  ":is([data-play]:hover, [data-play]:focus-visible) [data-part='strip']": {
    animation: `${roll} 1800ms ease-in-out`,
  },
  ":is([data-play]:hover, [data-play]:focus-visible) [data-part='strip-gap']": {
    animation: `${rollGap} 1800ms ease-in-out`,
  },
  ":is([data-play]:hover, [data-play]:focus-visible) [data-part='puff']": {
    animation: `${evaporate} 1400ms ease-in-out`,
  },
});
