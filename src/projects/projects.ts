import { getEntries, type CollectionEntry } from "astro:content";
import guardraylMark from "./marks/guardrayl.svg?url";
import polyphMark from "./marks/polyph.svg?url";
import vaporcssMark from "./marks/vaporcss.svg?url";
import { fields } from "./projects.styles";

export type Project = CollectionEntry<"projects">;

/** The order on the site, and the logo and background color of each project. */
const looks = {
  guardrayl: { mark: guardraylMark, field: fields.guardrayl },
  polyph: { mark: polyphMark, field: fields.polyph },
  vaporcss: { mark: vaporcssMark, field: fields.vaporcss },
};

type ProjectId = keyof typeof looks;

function isProjectId(id: string): id is ProjectId {
  return id in looks;
}

export function projectLook(id: string) {
  if (!isProjectId(id)) {
    throw new Error(`Add a logo and a color for the project "${id}" in src/projects/projects.ts.`);
  }
  return looks[id];
}

export function getProjects(): Promise<Project[]> {
  return getEntries(Object.keys(looks).map((id) => ({ collection: "projects" as const, id })));
}
