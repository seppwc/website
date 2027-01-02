---
name: VaporCSS
tagline: Write styles in TypeScript and ship plain CSS
version: "0.6.0"
docs: https://seppwc.github.io/vaporcss/docs
repo: https://github.com/seppwc/vaporcss
npm: https://www.npmjs.com/package/vaporcss
---

VaporCSS lets you write CSS as typed objects in JavaScript or TypeScript. When you build your app, it turns them into an ordinary stylesheet and plain class names, and your style definitions evaporate from the bundle.

## The problem

Writing styles next to your components is convenient, but the usual options each have a cost. Libraries such as Emotion and Styled Components do their work in the browser, which adds JavaScript to every page. Utility classes avoid that, but move your styling into long `className` strings. CSS Modules keep styles in separate files with weaker type checking.

VaporCSS keeps the styles in TypeScript, where your editor can complete and check them, and does the work at build time. Declarations that appear more than once share one class, and unused styles are removed from the final bundle.

## Why I started it

VaporCSS started as an experiment: I was trying to create a JSS plugin that would atomise style definitions, like Tailwind does. In the end, it felt easier to just try to learn how to write a compiler myself, in Babel.

## What it looks like

You write this:

```ts
import { defineStyles } from "vaporcss";

export const styles = defineStyles({
  card: {
    color: "white",
    background: "#232322",
    ":hover": { background: "#333332" },
  },
  button: {
    color: "white",
    background: "indigo",
  },
});
```

The production build contains this JavaScript:

```js
const styles = {
  card: "vpr-100c70e3 vpr-4a12f07 vpr-121252b",
  button: "vpr-100c70e3 vpr-2a9e0b7",
};
```

And this CSS, formatted here for reading:

```css
.vpr-100c70e3 { color: white; }
.vpr-4a12f07 { background: #232322; }
.vpr-2a9e0b7 { background: indigo; }
.vpr-121252b:hover { background: #333332; }
```

Both styles use `color: white`, so they share the class `vpr-100c70e3`.

There is also support for themes, CSS variables, keyframes, global styles, and variants. Variants are the one place where a little JavaScript stays: a small function that looks up the right class names.

## Status

VaporCSS is at 0.6.0. It is before 1.0, so expect the API to change, and read the [changelog](https://github.com/seppwc/vaporcss/blob/main/CHANGELOG.md) before you upgrade.

It has plugins for Vite (5 to 8), Rollup, Rolldown, esbuild, webpack, Rspack, and Babel, and it does not depend on a particular UI framework.

## Try it

You need Node.js 20 or later, and TypeScript 5.4 or later if you use it.

```bash
npm install -D vaporcss @vaporcss/plugin
```

Then add the plugin to your bundler, for example Vite:

```ts
import { defineConfig } from "vite";
import vapor from "@vaporcss/plugin/vite";

export default defineConfig({
  plugins: [vapor()],
});
```

- [Playground](https://seppwc.github.io/vaporcss/playground), which runs in your browser
- [Style Your First App](https://seppwc.github.io/vaporcss/docs/tutorials/first-app)
- [Source on GitHub](https://github.com/seppwc/vaporcss) (MIT license)
