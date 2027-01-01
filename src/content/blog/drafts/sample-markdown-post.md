---
title: "Sample post: everything Markdown can do here"
description: Filler text that shows headings, code, lists, quotes and tables.
date: 2027-01-01
projects: [vaporcss]
---

This paragraph shows body text, with **bold text**, *italics*, a [link to the projects](../../projects/) and some `inline code`.

## Code

Code blocks are highlighted at build time, so they add no JavaScript to the page.

```ts
import { defineStyles } from "vaporcss";

export const styles = defineStyles({
  card: {
    padding: "1.5rem",
    borderRadius: "12px",
    "@media (min-width: 768px)": { padding: "2rem" },
  },
});
```

## Lists and quotes

- Published posts are in `src/content/blog/published/`.
- The file name becomes the address.
- A file in `src/content/blog/drafts/` is left out of the site.

> A quote stands out from the text around it.

### A table

| Field | What it does |
| --- | --- |
| `title` | The heading, and the title in the browser tab |
| `date` | Sorts the blog, newest first |
| `projects` | Lists the post on those project pages |
