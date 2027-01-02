import { defineCollection, reference } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

/** Strict, so that a misspelled field stops the build. */
const postSchema = z.strictObject({
  title: z.string(),
  description: z.string(),
  date: z.coerce.date(),
  /** Projects the post is about. It is then listed on their pages. */
  projects: z.array(reference("projects")).default([]),
});

const published = defineCollection({
  loader: glob({ base: "./src/content/blog/published", pattern: "*.{md,mdx}" }),
  schema: postSchema,
});

/** Shown in `pnpm dev`, and never part of the built site. */
const drafts = defineCollection({
  loader: glob({ base: "./src/content/blog/drafts", pattern: "*.{md,mdx}" }),
  schema: postSchema,
});

const projects = defineCollection({
  loader: glob({ base: "./src/content/projects", pattern: "*.{md,mdx}" }),
  schema: z.object({
    name: z.string(),
    tagline: z.string().max(90),
    version: z.string(),
    website: z.url(),
    repo: z.url(),
    npm: z.url(),
  }),
});

export const collections = { published, drafts, projects };
