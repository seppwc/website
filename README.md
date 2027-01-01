# website

Personal website and blog, built with [Astro](https://astro.build), MDX and [VaporCSS](https://github.com/seppwc/vaporcss).

## Run it

Needs Node.js 22.23.4 or later, and pnpm.

```bash
pnpm install
pnpm dev      # http://localhost:4321
pnpm check    # types
pnpm build    # writes the site to dist/
```

## Write a post

Add a file to `src/content/blog/`. The file name becomes the address. Use `.md`, or `.mdx` to use components in the post.

```yaml
---
title: The title
description: One or two sentences for the blog list and search engines.
date: 2027-01-31
projects: [guardrayl] # optional, lists the post on that project's page
draft: true # optional, shows the post only in `pnpm dev`
---
```

Project pages are in `src/content/projects/`.

## Before launch

- Set the domain and the name in `src/site.ts`.
- Write the "About me" text in `src/pages/index.astro`.
- Delete the two sample posts in `src/content/blog/`.

## VaporCSS in Astro

`integrations/vaporcss.ts` keeps the stylesheet that VaporCSS 0.6.0 would otherwise lose in an Astro build. Colors and fonts are plain constants in `src/design/theme.ts`, because a `defineTheme` theme cannot be read from another file yet.
