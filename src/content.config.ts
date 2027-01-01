import { defineCollection, reference } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const blog = defineCollection({
  loader: glob({ base: "./src/content/blog", pattern: "**/*.{md,mdx}" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    /** Projects the post is about. It is then listed on their pages. */
    projects: z.array(reference("projects")).default([]),
    /** Drafts show in `pnpm dev`, and are left out of the build. */
    draft: z.boolean().default(false),
    /** Marks filler text that is not a real post. */
    sample: z.boolean().default(false),
  }),
});

const projects = defineCollection({
  loader: glob({ base: "./src/content/projects", pattern: "*.{md,mdx}" }),
  schema: z.object({
    name: z.string(),
    tagline: z.string().max(90),
    version: z.string(),
    docs: z.url(),
    repo: z.url(),
    npm: z.url(),
  }),
});

export const collections = { blog, projects };
