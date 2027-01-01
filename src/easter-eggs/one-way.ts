import letterSvg from "../projects/marks/polyph.svg?raw";
import { addActor, withStage } from "./stage";

const LETTER_SIZE = 72;
const LETTER_GAP = 14;
const MAX_LETTERS = 12;

/** Letters land all over the page, then agree that there is one way to stand. */
export function lineUpInOneWay(): Promise<void> {
  return withStage(async (stage) => {
    const step = LETTER_SIZE + LETTER_GAP;
    const count = Math.min(MAX_LETTERS, Math.floor((window.innerWidth - LETTER_GAP) / step));
    const lineX = (window.innerWidth - count * step + LETTER_GAP) / 2;
    const lineY = (window.innerHeight - LETTER_SIZE) / 2;

    const letters = Array.from({ length: count }, async (_, index) => {
      const letter = addActor(stage, letterSvg, LETTER_SIZE);
      const messyX = Math.random() * (window.innerWidth - LETTER_SIZE);
      const messyY = Math.random() * (window.innerHeight - LETTER_SIZE);
      const messy = `translate(${messyX}px, ${messyY}px) rotate(${Math.random() * 720 - 360}deg)`;
      const neatX = lineX + index * step;
      const neat = `translate(${neatX}px, ${lineY}px) rotate(0deg)`;
      const hop = `translate(${neatX}px, ${lineY - 46}px) rotate(0deg)`;
      const gone = `translate(${neatX}px, ${window.innerHeight + LETTER_SIZE}px) rotate(0deg)`;

      await letter.animate(
        { transform: [`translate(${messyX}px, ${-LETTER_SIZE * 2}px) rotate(0deg)`, messy] },
        { duration: 700, delay: index * 50, easing: "cubic-bezier(0.3, 1.3, 0.5, 1)", fill: "both" },
      ).finished;
      await letter.animate(
        { transform: [messy, neat] },
        { duration: 650, delay: 900 - index * 50, easing: "cubic-bezier(0.6, 0, 0.2, 1.2)", fill: "forwards" },
      ).finished;
      await letter.animate(
        { transform: [neat, hop, neat] },
        { duration: 420, delay: 250 + index * 70, easing: "ease-in-out", fill: "forwards" },
      ).finished;
      await letter.animate(
        { transform: [neat, gone] },
        { duration: 500, delay: 700, easing: "ease-in", fill: "forwards" },
      ).finished;
    });
    await Promise.all(letters);
  });
}
