import { getEntries, type CollectionEntry } from "astro:content";
import type { Accent } from "../design/accents";
import guardraylMark from "./marks/guardrayl.svg?raw";
import polyphMark from "./marks/polyph.svg?raw";
import vaporcssMark from "./marks/vaporcss.svg?raw";
import { fields } from "./projects.styles";

export type Project = CollectionEntry<"projects">;

interface ProjectLook {
  mark: string;
  field: string;
  accent: Accent;
}

/** The order on the site, and the logo and colors of each project. */
const looks = {
  guardrayl: { mark: guardraylMark, field: fields.guardrayl, accent: "guardrayl" },
  polyph: { mark: polyphMark, field: fields.polyph, accent: "polyph" },
  vaporcss: { mark: vaporcssMark, field: fields.vaporcss, accent: "vaporcss" },
} satisfies Record<string, ProjectLook>;

type ProjectId = keyof typeof looks;

function isProjectId(id: string): id is ProjectId {
  return id in looks;
}

export function projectLook(id: string): ProjectLook {
  if (!isProjectId(id)) {
    throw new Error(`Add a logo and a color for the project "${id}" in src/projects/projects.ts.`);
  }
  return looks[id];
}

export function getProjects(): Promise<Project[]> {
  return getEntries(Object.keys(looks).map((id) => ({ collection: "projects" as const, id })));
}
