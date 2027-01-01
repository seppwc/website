---
name: Polyph
tagline: A TypeScript frontend framework built for AI to write
version: "0.5.0"
docs: https://seppwc.github.io/polyph/docs
repo: https://github.com/seppwc/polyph
npm: https://www.npmjs.com/package/polyph
---

Polyph is a TypeScript framework for building user interfaces in the browser. It is designed for code that an AI agent writes and a person reviews, so it prefers explicit code over short code, and has one way to do each thing.

## The problem

Most frontend frameworks are designed to be pleasant to type. They offer short syntax, automatic re-renders, and several ways to do the same task. That flexibility leaves room for bugs that are easy to write and hard to spot: an effect that loops forever, a failed request that nobody handles, a loading state that was forgotten.

Polyph makes those mistakes fail a check instead:

- Each component lists its states and the events that move between them, so you can see everything it can do.
- Requests must handle errors, and data from a query must cover loading, error, and ready.
- The compiler explains what is wrong, why it matters, and usually how to fix it, in a form that agents can read too.
- Examples sit next to the component and run as tests.

## Why I started it

Honestly, Polyph was just an experiment at first: could a framework built for AI coders lead to more consistent and reliable code? Most frameworks are written with brevity and humans in mind, but an AI doesn't care about writing a lot of code. The issue is that it is trained on bad habits, and the freedom in some frameworks means that two agents can end up with two different solutions to the same problem. My hope is that Polyph solves this by having one way to do things.

## What it looks like

A counter, with its test:

```tsx
import { component, t } from "polyph";

export const Counter = component("Counter", {
  props: {
    initialCount: t.default(t.int(), 0),
  },
  events: {
    inc: null,
  },
  initial: "ready",
  ctx: (props) => ({ count: props.initialCount }),
  states: {
    ready: {
      on: {
        inc: {
          assign: (ctx) => ({ count: ctx.count + 1 }),
        },
      },
    },
  },
  view: ({ ctx, send }) => (
    <button onClick={() => send("inc")}>Count: {ctx.count}</button>
  ),
  examples: [
    {
      name: "increments count on click",
      steps: [{ click: { role: "button", name: "Count: 0" } }],
      expect: {
        state: "ready",
        ctx: { count: 1 },
        a11y: [{ role: "button", name: "Count: 1" }],
      },
    },
  ],
});
```

If you write `onClick={send("inc")}` by mistake, `polyph check` reports:

```text
error POLYPH406: "send(...)" cannot be evaluated outside an event-handler body.
  why: Calling send() directly during view setup fires immediately instead of on user interaction.
  fix (safe): Wrap send(...) in an arrow function, e.g. () => send("event"). (() => send("inc"))
```

## Status

Polyph is at 0.5.0 and is an early project. Minor releases can still break code, and the [upgrade guide](https://seppwc.github.io/polyph/docs/guides/upgrading) describes what to change.

Whether it really helps AI agents is not proven yet. The only [benchmark](https://seppwc.github.io/polyph/docs/benchmark) so far is one run of seven tasks with one model, on version 0.1. It showed no clear difference in correctness from React, and Polyph needed more attempts and more lines of code.

## When to choose something else

Polyph renders only in the browser, so pick another framework if your pages must be in the HTML for search engines. It has no components of its own. Component libraries made for SolidJS 1 work in it, and React components do not.

## Try it

You need Node.js 20 or later, and Vite 5 or 6.

```bash
npm install polyph
npm install -D @polyph/cli @polyph/compiler vite@6 typescript@5
```

- [Getting Started](https://seppwc.github.io/polyph/docs/getting-started)
- [Coming from React](https://seppwc.github.io/polyph/docs/guides/coming-from-react)
- [Source on GitHub](https://github.com/seppwc/polyph) (MIT license)
