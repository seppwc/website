import cubeSvg from "../projects/marks/guardrayl.svg?raw";
import barrierSvg from "./barrier.svg?raw";
import { addActor, withStage } from "./stage";

const CUBE_SIZE = 130;
const BARRIER_SIZE = 190;
const FLOOR_GAP = 24;

/** The cube speeds along the bottom of the window, hits a barrier, and the barrier holds. */
export function crashIntoGuardrail(): Promise<void> {
  return withStage(async (stage) => {
    const barrier = addActor(stage, barrierSvg, BARRIER_SIZE);
    const cube = addActor(stage, cubeSvg, CUBE_SIZE);
    const barrierX = window.innerWidth * 0.94 - BARRIER_SIZE;
    const barrierY = window.innerHeight - BARRIER_SIZE;
    const cubeY = window.innerHeight - CUBE_SIZE - FLOOR_GAP;
    const impactX = barrierX - CUBE_SIZE + 12;
    const at = (x: number, y: number, extra = "") => `translate(${x}px, ${y}px) ${extra}`;

    cube.style.transform = at(-CUBE_SIZE * 2, cubeY);
    await barrier.animate(
      { transform: [at(barrierX, window.innerHeight), at(barrierX, barrierY)] },
      { duration: 450, easing: "cubic-bezier(0.3, 1.5, 0.5, 1)", fill: "forwards" },
    ).finished;

    await cube.animate(
      { transform: [at(-CUBE_SIZE * 2, cubeY), at(impactX, cubeY)] },
      { duration: 800, easing: "cubic-bezier(0.5, 0, 0.9, 0.6)", fill: "forwards" },
    ).finished;

    barrier.animate(
      {
        transform: [0, 5, -3, 0].map((tilt) => at(barrierX, barrierY, `rotate(${tilt}deg)`)),
        transformOrigin: ["50% 100%", "50% 100%"],
      },
      { duration: 500 },
    );
    for (const facet of cube.querySelectorAll("[data-part='facet']")) {
      facet.animate(
        {
          transform: ["none", "translate(var(--x), var(--y))", "translate(var(--x), var(--y))", "none"],
          offset: [0, 0.25, 0.6, 1],
        },
        { duration: 1300, easing: "ease-out" },
      );
    }
    cube.querySelector("[data-part='shade']")?.animate({ opacity: [1, 0, 0, 1] }, { duration: 1300 });
    await cube.animate(
      { transform: [at(impactX, cubeY), at(impactX - 110, cubeY - 50), at(impactX - 170, cubeY)] },
      { duration: 1300, easing: "ease-out", fill: "forwards" },
    ).finished;

    await Promise.all([
      cube.animate(
        { transform: [at(impactX - 170, cubeY), at(-CUBE_SIZE * 2, cubeY)] },
        { duration: 1100, delay: 350, easing: "ease-in", fill: "forwards" },
      ).finished,
      barrier.animate(
        { transform: [at(barrierX, barrierY), at(barrierX, window.innerHeight)] },
        { duration: 400, delay: 1000, easing: "ease-in", fill: "forwards" },
      ).finished,
    ]);
  });
}
