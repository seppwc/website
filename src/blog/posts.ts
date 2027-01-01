import { getCollection, type CollectionEntry } from "astro:content";
import { sitePath } from "../site";

export type Post = CollectionEntry<"published"> | CollectionEntry<"drafts">;

export async function getPublishedPosts(): Promise<Post[]> {
  return newestFirst(await getCollection("published"));
}

/** Returns the drafts in `pnpm dev`, and nothing when the site is built. */
export async function getDrafts(): Promise<Post[]> {
  return import.meta.env.DEV ? newestFirst(await getCollection("drafts")) : [];
}

export function postUrl(post: Post): string {
  return sitePath(`blog/${post.id}/`);
}

function newestFirst(posts: Post[]): Post[] {
  return posts.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}
