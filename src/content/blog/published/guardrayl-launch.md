---
title: "Guardrayl 0.1.0: a TypeScript backend framework that checks your architecture"
description: "Guardrayl is a Node.js framework built for AI to write. It turns architecture rules into errors you see before you deploy, and it makes you pay for that in extra files."
date: 2027-01-01
projects: [guardrayl]
---

> **Update, 2 January 2027:** Guardrayl 0.2.0 added live rooms, which use WebSockets on Cloudflare. I have also built my first project with it, a party game. [Read how it works](../go-on-press-it/).

Here is a mistake that most backend frameworks let you ship: you add an endpoint and forget the access check. The endpoint works, for everyone. No test fails, because nobody wrote a test for the check that isn't there.

In Guardrayl, leaving it out is an error:

```text
issue-invoice.op.ts:7:37 [operation-rules] command() is missing the required 'access' property.
  fix: Add 'access: roles.any("<role>")', a guard(), or 'access: "public"' if anyone may call it.
```

TypeScript reports the missing property too. An endpoint can still be public, but somebody has to write that down, and a reviewer can see it.

Guardrayl is a TypeScript backend framework for Node.js, built for AI to write. Its first release, 0.1.0, is [on npm](https://www.npmjs.com/package/guardrayl) under the MIT license. This post shows what it looks like, what it checks, and what those checks cost you.

I started it a little while after joining a new team at work. On my previous team, the architecture was a wild west. Contexts and business models had bled into each other, so adding a feature meant touching loads of unrelated files.

The new team was fully into domain-driven design (DDD), and after working on their projects I fell in love with it. But even when you know DDD, it is hard to follow correctly every time, and that is true for agents as well. So I took an old project of mine, originally called FuchsiaJS, gave it a compiler, and started adapting it to follow DDD principles. That became Guardrayl.

## Why build a framework for AI to write?

A coding agent often works with only part of your project in view. It can write a file that looks fine and still break a rule that your team agreed on months ago, because that rule lives in a wiki page or in somebody's head.

Guardrayl puts those rules in a command, `guardrayl check`. It type-checks the project, enforces the architecture, and runs the examples that every operation carries. Each architecture error comes with a suggested fix, so an agent can run the command, read the result, and try again. People get the same errors, and can also see them [in their editor](https://guardrayl.dev/docs/tools/editor).

There are two ways to connect an agent. `guardrayl mcp` offers the checks as tools through the Model Context Protocol, and `guardrayl new agents` writes an `AGENTS.md` with the conventions.

I have not built anything of my own with Guardrayl yet. Its biggest test so far has been its own documentation. The apps in the docs are put together from the code blocks on the page, and `guardrayl check` runs on them as part of the test suite. That has caught bad practices in our own examples. It has also shown us sore spots in the framework, which we could then tweak.

## What the code looks like

Say you want to issue an invoice, and an invoice can be issued only once. That rule goes in an aggregate, which is an object that protects its own state:

```ts
// src/contexts/billing/domain/invoice.ts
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

The code that loads and saves invoices sits behind a port, which is an interface to something outside the application:

```ts
// src/contexts/billing/ports/invoice-repository.ts
import { repository } from "guardrayl";
import { Invoice } from "../domain/invoice.ts";

export const InvoiceRepository = repository(Invoice);
```

A command connects the two. It says who may call it, what goes in and out, how it can fail, and what it uses:

```ts
// src/contexts/billing/operations/issue-invoice.op.ts
import { command, t, type Id } from "guardrayl";
import { Invoice } from "../domain/invoice.ts";
import { InvoiceRepository } from "../ports/invoice-repository.ts";

const invoiceId = "inv_1" as Id<"invoice">;

export const issueInvoice = command({
  access: "public", // fine for a demo, not for real invoices
  schema: {
    input: t.object({ invoiceId: t.id("invoice") }),
    output: t.object({ status: t.string() }),
    errors: {
      ...Invoice.errors.pick("alreadyIssued"),
      invoiceNotFound: t.void(),
    },
  },
  uses: { invoiceRepository: InvoiceRepository },
  async run({ input, uses, ok, fail }) {
    const invoice = await uses.invoiceRepository.get(input.invoiceId);
    if (!invoice) return fail.invoiceNotFound();

    const result = invoice.issue();
    if (!result.ok) return result;

    await uses.invoiceRepository.save(invoice);
    return ok({ status: invoice.state.status });
  },
  examples: [
    {
      name: "issues a draft invoice",
      input: { invoiceId },
      given: {
        invoiceRepository: { get: Invoice.create({ id: invoiceId, status: "draft" }) },
      },
      expect: {
        output: { status: "issued" },
        saved: { id: invoiceId, status: "issued" },
      },
    },
    {
      name: "rejects an invoice that was already issued",
      input: { invoiceId },
      given: {
        invoiceRepository: { get: Invoice.create({ id: invoiceId, status: "issued" }) },
      },
      expect: { error: "alreadyIssued", data: { invoiceId } },
    },
    {
      name: "reports an unknown invoice",
      input: { invoiceId },
      given: { invoiceRepository: { get: null } },
      expect: { error: "invoiceNotFound" },
    },
  ],
});
```

There is no route to register. The file's place in the project gives it a URL, `POST /rpc/billing.issueInvoice`. The examples are its tests, and they run in memory, so you can check all of this before you have chosen a database.

To serve it, you also need an adapter, the code that implements the port. With the in-memory one from [Getting Started](https://guardrayl.dev/docs/getting-started), the first request issues the invoice:

```json
{ "ok": true, "data": { "status": "issued" } }
```

The second gets a `422` and the error that the aggregate declared:

```json
{ "ok": false, "error": "alreadyIssued", "data": { "invoiceId": "inv_1" } }
```

## What happens when you break a rule

Here are three small mistakes in that code, and what `guardrayl check` says about each. File paths are shortened.

**Reading the clock in the domain,** with `new Date()` inside `issue()`:

```text
invoice.ts:16:23 [no-domain-io] Domain modules must not use new Date().
  fix: Pass the current time as a parameter from the operation or a clock port.
```

**Ignoring a failure,** by calling `invoice.issue()` without looking at the result:

```text
issue-invoice.op.ts:22:5 [checked-action-result] The result of invoice.issue() is ignored, but the action can fail.
  fix: Keep the result and handle the failure before saving: if (!result.ok) return result. [...]
```

**Saving twice in one command:**

```text
issue-invoice.op.ts:26:11 [single-save] A command, subscriber, or saga step may save at most one aggregate per transaction.
  fix: Save only the primary aggregate here and trigger secondary aggregate updates via domain events and subscribers.
```

TypeScript alone accepts all three. `guardrayl dev` also checks the rules while you work, but it does not run the examples, so run `guardrayl check` in CI. Some rules, such as the limit on saves, are enforced while the app runs, too.

## The choices, and what they cost

Guardrayl takes most of its ideas from DDD, and it is stricter than the books in several places. These are the choices you are most likely to notice:

| Choice | What you gain | What it costs |
| --- | --- | --- |
| Repositories only have `get` and `save`. Other lookups use a separate read port. | A new list on a page never touches the code that saves data. | You often have two ports for one table. |
| Business rules return failures instead of throwing. | Every expected failure is in the types. | You write `if (!result.ok) return result;` a lot. |
| The domain cannot read the clock or create random values. | The same input gives the same result, so tests need only plain values. | You need a port for the clock, another for new IDs, and an extra argument. |
| A command saves one aggregate. Other changes follow from events. | Transactions are short, and conflict less often. | For a moment, an order can be placed while its stock is not reserved yet. |
| Operations cannot call each other. | You can read one from top to bottom and know what it changes and how it can fail. | Similar operations repeat a few lines. |

The fourth one changes how you design an app, so look at it before you commit. If two things must never disagree, even for a moment, they belong in the same aggregate. The [Guardrayl & DDD](https://guardrayl.dev/docs/guardrayl-and-ddd) page explains each choice, including the ones I left out here.

Two of these are still open in my mind. I keep coming back to the rule that operations cannot call each other, although contracts now solve most of it: one context can offer queries to another, including internal ones that are not open to outside callers. And if repositories with only `get` and `save` become a sticking point for people, we might change that in the future.

## When not to use it

All of this takes more code. The documentation compares one small feature, closing a ticket stored in PostgreSQL, with its tests. It took 5 files and 151 lines in Guardrayl, and 3 files and 105 lines with Express and Zod. Later commands on tickets can reuse some of those files, but the first one feels like a lot.

Choose something lighter if:

- your app mostly stores and shows data, without many rules to protect
- you are writing a prototype or a script that you will throw away
- you need streaming or WebSockets, which Guardrayl's operations and pages do not support

The checks have limits, too. They can tell you that a file is in the wrong folder, but not that your model of the business is wrong. That still takes conversations with the people who know it.

## This is 0.1.0

Until 1.0.0, a minor version such as 0.2.0 may break your app. The changelog marks those changes as **Breaking**, and the [stability page](https://github.com/seppwc/guardrayl/blob/main/STABILITY.md) lists what will be promised from 1.0.0 on.

You need Node.js 22.18 or later, and TypeScript 5.9 or 6. TypeScript 7 is not supported yet.

Guardrayl has only just been released, and nobody is running it in production yet. I think it is worth a go if you want more structure in your backend code, or if you are a small team that is happy to prototype with new tech.

## Try it

```bash
npx @guardrayl/cli new app billing-service
cd billing-service
npm install
npx guardrayl check
npx guardrayl dev
```

From there, [Getting Started](https://guardrayl.dev/docs/getting-started) builds the invoice example from this post, and the [Support Desk example](https://github.com/seppwc/guardrayl/tree/main/examples/support-desk) is a complete app with pages, sign-in, and a database.

If a rule gets in your way, or a suggested fix makes no sense, please [open an issue](https://github.com/seppwc/guardrayl/issues).
