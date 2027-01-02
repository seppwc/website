import { getCollection, type CollectionEntry } from "astro:content";
import type { Accent } from "../design/accents";
import { projectLook } from "../projects/projects";
import { sitePath } from "../site";

export const BLOG_ACCENT: Accent = "polyph";

export type Post = CollectionEntry<"published"> | CollectionEntry<"drafts">;

export async function getPublishedPosts(): Promise<Post[]> {
  return newestFirst(await getCollection("published"));
}

/** Returns the drafts in `pnpm dev`, and nothing when the site is built. */
export async function getDrafts(): Promise<Post[]> {
  return import.meta.env.DEV ? newestFirst(await getCollection("drafts")) : [];
}

/** A post about one project uses its color. Any other post uses the color of the blog page. */
export function postAccent({ data: { projects } }: Post): Accent {
  return projects.length === 1 ? projectLook(projects[0].id).accent : BLOG_ACCENT;
}

export function postUrl(post: Post): string {
  return sitePath(`blog/${post.id}/`);
}

function newestFirst(posts: Post[]): Post[] {
  return posts.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}
