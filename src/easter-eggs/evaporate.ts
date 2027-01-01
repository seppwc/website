const BLOCKS = "main :is(h1, h2, h3, p, li, pre, blockquote, table, time, [data-play] svg)";
const STAGGER_MS = 450;

/** Everything on the page drifts off as vapor, then condenses again. */
export function evaporatePage(): Promise<void> {
  const blocks = [...document.querySelectorAll(BLOCKS)].filter(
    (block) => !block.parentElement?.closest(BLOCKS) && isOnScreen(block),
  );
  return evaporate(blocks);
}

export async function evaporate(elements: Element[]): Promise<void> {
  const vapor = { opacity: 0, filter: "blur(10px)" };
  const solid = { opacity: 1, filter: "blur(0)", transform: "none" };

  await Promise.all(
    elements.map((element) => {
      const delay = Math.random() * STAGGER_MS;
      const sway = Math.random() * 60 - 30;
      return element.animate(
        [
          { ...solid, offset: 0 },
          { ...vapor, transform: `translate(${sway}px, -90px) scale(1.06)`, offset: 0.42 },
          { ...vapor, transform: "translateY(24px)", offset: 0.6 },
          { ...solid, offset: 1 },
        ],
        { duration: 2600, delay, easing: "ease-in-out" },
      ).finished;
    }),
  );
}

function isOnScreen(element: Element): boolean {
  const { top, bottom } = element.getBoundingClientRect();
  return bottom > 0 && top < window.innerHeight;
}
