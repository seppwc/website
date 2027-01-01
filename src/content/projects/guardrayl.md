---
name: Guardrayl
tagline: A Node.js backend framework that checks your architecture like your types
version: "0.1.0"
docs: https://guardrayl.dev/docs
repo: https://github.com/seppwc/guardrayl
npm: https://www.npmjs.com/package/guardrayl
---

Guardrayl is a TypeScript framework for Node.js backends. It gives each kind of code one place to live, and a command, `guardrayl check`, that tells you when something is missing or in the wrong place.

## The problem

Many backend bugs come from something a person forgot: an endpoint without an access check, a read that quietly writes, a business rule copied into one endpoint but not the next. Teams usually write down rules to prevent this and hope that code review catches the rest.

Guardrayl turns those rules into checks:

- Every endpoint must say who may call it, even if that is everyone.
- Queries and pages can only read. They have no way to save anything.
- Business rules live in the domain code, which has no access to a database, the clock, or the network.
- Every endpoint comes with examples, and the check runs them as tests in memory.

The same checks help coding agents, which often see only part of a project. Every problem is reported with a suggested fix.

## Why I started it

On earlier teams, adding a feature often meant touching lots of unrelated files, because contexts and business models had leaked into each other. Then I joined a team that was going all in on domain-driven design (DDD), and I fell in love with it. But even when you know DDD, it is hard to follow correctly every time, and that goes for coding agents too. So I took an old project of mine, FuchsiaJS, gave it a compiler, and started adapting it to follow DDD principles. That became Guardrayl.

## What it looks like

Business rules go in an aggregate. This one makes sure that an invoice is issued only once:

```ts
import { aggregate, t } from "guardrayl";

export const Invoice = aggregate("Invoice", {
  state: t.object({
    id: t.id("invoice"),
    status: t.enum(["draft", "issued"]),
  }),
  errors: {
    alreadyIssued: t.object({ invoiceId: t.id("invoice") }),
  },
  actions: {
    issue({ state, fail }) {
      if (state.status === "issued") {
        return fail.alreadyIssued({ invoiceId: state.id });
      }
      return { ...state, status: "issued" };
    },
  },
});
```

A command makes that action available over HTTP. If you forget to say who may call the command, `guardrayl check` fails, and its output includes:

```text
issue-invoice.op.ts:7:37 [operation-rules] command() is missing the required 'access' property.
  fix: Add 'access: roles.any("<role>")', a guard(), or 'access: "public"' if anyone may call it.
```

[Getting Started](https://guardrayl.dev/docs/getting-started) builds the whole service, including the command and the server.

## Status

Guardrayl is brand new: 0.1.0, the first release, came out on 1 January 2027. Until 1.0, a minor version such as 0.2.0 may break your app. The changelog marks those changes, and the [stability page](https://github.com/seppwc/guardrayl/blob/main/STABILITY.md) says what will be promised from 1.0 on.

It needs Node.js 22.18 or later and TypeScript 5.9 or 6. There are packages for PostgreSQL, MongoDB, AWS Lambda, Google Cloud Functions, and OpenTelemetry.

## When to choose something else

The structure costs code. In the project's own comparison, one small feature took 151 lines with Guardrayl and 105 with Express and Zod. It is a poor fit for prototypes, for apps that mostly store and show data, and for anything that needs streaming or WebSockets.

## Try it

```bash
npx @guardrayl/cli new app my-service
cd my-service
npm install
npx guardrayl dev
```

- [Why Guardrayl](https://guardrayl.dev/docs/why-guardrayl)
- [Tutorials](https://guardrayl.dev/docs/tutorials)
- [Source on GitHub](https://github.com/seppwc/guardrayl) (MIT license)
