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

Each post is one file, and its folder decides whether it is on the website:

- `src/content/blog/drafts/`: only shown in `pnpm dev`, under "Drafts" on the blog page.
- `src/content/blog/published/`: on the website.

To publish a post, set its date and move the file from `drafts/` to `published/`. To take it down, move it back. The file name becomes the address. Use `.md`, or `.mdx` to use components in the post.

This repository is public, so anyone can read a draft on GitHub once it is pushed.

```yaml
---
title: The title
description: One or two sentences for the blog list and search engines.
date: 2027-01-31
projects: [guardrayl] # optional, lists the post on that project's page
---
```

Project pages are in `src/content/projects/`.

In a post, link to other pages of the site with a relative link, such as `[Polyph](../../projects/polyph/)`.

## Publishing the site

`.github/workflows/deploy.yml` checks and builds the site for every pull request. After each push to `main`, it also publishes it to GitHub Pages at <https://lagbox.dev>. In the repository settings, the source under Pages must be "GitHub Actions".

The domain is set in two places that must match: the repository settings under Pages, and `url` in `src/site.ts`. Without a custom domain, use `https://seppwc.github.io` as the `url` and `/website/` as the `base`.

## VaporCSS in Astro

`integrations/vaporcss.ts` keeps the stylesheet that VaporCSS 0.6.0 would otherwise lose in an Astro build. It also adds a version to the stylesheet's address, so that returning visitors never see a new page with old styles. Colors and fonts are plain constants in `src/design/theme.ts`, because a `defineTheme` theme cannot be read from another file yet.

## Colors

Pages are neutral, with color only in small details: the stripe at the top, links, and the dots beside project names. The accents come from the three project logos: pink for Guardrayl, yellow for Polyph and teal for VaporCSS. They are in `src/design/accents.ts`. An element with `data-accent="polyph"`, and everything in it, uses that project's color. Each page passes its `accent` to the layout. A post about one project gets that project's color, and any other post gets the yellow of the blog page.

## Animations and easter eggs

- Each logo has its own hover animation, in `src/projects/project-mark.motion.ts`. The parts that move are marked with `data-part` in the SVG files.
- The box beside the site name is a single line that never crosses itself, in `src/layout/box-logo.svg`. It draws itself again on hover. The browser tab icon is made from the same file. The image that apps show for a shared link (`public/link-preview.png`) and the home screen icon (`public/apple-touch-icon.png`) are fixed pictures, so replace them if the name, logo or accents change.
- Typing `guardrayl`, `polyph` or `vaporcss` on any page plays an easter egg. On a phone, tap the logo on a project page three times. The code is in `src/easter-eggs/`, and loads only when somebody finds one.
- Visitors who ask their system for reduced motion see none of this.
