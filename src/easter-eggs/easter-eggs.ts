/**
 * Type the name of a project on any page, or tap its logo three times on its
 * own page. Each egg loads only when somebody finds it.
 */
const eggs: Record<string, () => Promise<() => Promise<void>>> = {
  guardrayl: async () => (await import("./guardrail-crash")).crashIntoGuardrail,
  polyph: async () => (await import("./one-way")).lineUpInOneWay,
  vaporcss: async () => (await import("./evaporate")).evaporatePage,
};

const TAPS_TO_OPEN = 3;
const TAP_WINDOW_MS = 1500;
const longestName = Math.max(...Object.keys(eggs).map((name) => name.length));
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

let isPlaying = false;
let typed = "";

async function playEgg(name: string): Promise<void> {
  const loadEgg = eggs[name];
  if (!loadEgg || isPlaying || reducedMotion.matches) return;

  isPlaying = true;
  try {
    const play = await loadEgg();
    await play();
  } finally {
    isPlaying = false;
  }
}

document.addEventListener("keydown", ({ key, ctrlKey, metaKey, altKey }) => {
  if (key.length !== 1 || ctrlKey || metaKey || altKey) return;

  typed = (typed + key.toLowerCase()).slice(-longestName);
  const name = Object.keys(eggs).find((candidate) => typed.endsWith(candidate));
  if (!name) return;

  typed = "";
  void playEgg(name);
});

for (const logo of document.querySelectorAll<HTMLElement>("[data-egg]")) {
  let taps: number[] = [];
  logo.addEventListener("click", ({ timeStamp }) => {
    taps = [...taps.filter((tap) => timeStamp - tap < TAP_WINDOW_MS), timeStamp];
    if (taps.length < TAPS_TO_OPEN) return;

    taps = [];
    void playEgg(logo.dataset.egg ?? "");
  });
}

console.log(
  "%cYou look like someone who reads the console.%c\nTry typing the name of one of my projects anywhere on the page.",
  "font: 700 18px sans-serif",
  "font: 14px sans-serif",
);
