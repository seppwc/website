/** Runs a scene on a layer above the page that cannot be clicked, and removes it afterwards. */
export async function withStage(scene: (stage: HTMLElement) => Promise<void>): Promise<void> {
  const stage = document.createElement("div");
  stage.setAttribute("aria-hidden", "true");
  stage.style.cssText = "position:fixed;inset:0;overflow:hidden;pointer-events:none;z-index:10";
  document.body.append(stage);
  try {
    await scene(stage);
  } finally {
    stage.remove();
  }
}

/** Adds an SVG to the stage, with its top left corner in the corner of the window. */
export function addActor(stage: HTMLElement, svg: string, size: number): HTMLElement {
  const actor = document.createElement("div");
  actor.style.cssText = `position:absolute;left:0;top:0;width:${size}px;height:${size}px`;
  actor.innerHTML = svg;
  stage.append(actor);
  return actor;
}
