---
title: "One red button, three frameworks: building Go on, press it"
description: "How a party game for phones uses Guardrayl on the server, Polyph for the screens and VaporCSS for the look, and where the three did not fit neatly."
date: 2027-01-02
projects: [guardrayl, polyph, vaporcss]
---

[Go on, press it](https://pressit.lagbox.dev) is a party game for 3 to 12 people, each on their own phone. Everyone sees the same big red button. Press it and you win the points it shows. Each press also pushes up a hidden counter, and whoever pushes it to its limit blows up the button and loses everything they won that round.

![Two phones at the same moment. Ann has just pressed, so their button is a dotted outline that says "50, Out for 1 press". Bob's button is solid red, with "go on" written all around it.](./go-on-press-it/same-moment-two-phones.png)

The prize starts at 1 point and climbs to 100 in 12 seconds, so waiting pays, until somebody else gets there first. Rushing is dangerous too, because an early press adds more to the counter. After you press, you sit out while other people take their turn at being greedy.

When I [launched Guardrayl](../guardrayl-launch/), I wrote that I had not built anything of my own with it yet. This game is the first thing, and it also uses my other two projects: [Polyph](../../projects/polyph/) draws the screens, and [VaporCSS](../../projects/vaporcss/) styles them. I wrote a brief, Claude wrote the code, and I played the result and changed the rules that felt dull or unfair.

You can [play it now](https://pressit.lagbox.dev): open it on your phone and share the link with at least two other people, or practise alone against computer players.

## Who does what

| Part | Built with | Its job |
| --- | --- | --- |
| The rules | Plain TypeScript | Decides what a press does |
| The server | Guardrayl | Decides who may press, whose press came first, and what each phone may know |
| The screens | Polyph | Shows the right screen, and sends taps |
| The look | VaporCSS | Turns typed style objects into a CSS file at build time |

The rules are not in any of the frameworks. They live in a package with no dependencies, which cannot read the clock or roll a die: the time and the random numbers are passed in. That lets the server and the page run the same code. The server uses it to judge a press, and the page uses it to work out what the button shows right now, so the server never has to send "the prize is now 25" to twelve phones.

## The server: a press is one small command

A tap arrives at the server as a Guardrayl command. This is all of it, apart from its two examples, which run as tests:

```ts
// apps/server/src/contexts/party/operations/press.op.ts
export const press = command({
  access: roles.any("player"),
  schema: {
    input: t.object({ roomId: t.id("party") }),
    output: t.object({}),
    errors: { tooLate: t.void() },
  },
  uses: { table: GameTable },
  async run({ input, actor, uses, ok, fail }) {
    const counted = await uses.table.press(input.roomId, actor.id);
    // A failure is not sent to the other phones, and nothing has changed for them.
    if (!counted) return fail.tooLate();
    return ok({});
  },
  // ...examples
});
```

The input has no score, no time and no prize. A phone can only say "I pressed", so it cannot claim a bigger prize or an earlier press.

Each party is a live room, which arrived in Guardrayl 0.2.0. A room is one Cloudflare Durable Object with its own small database. It handles one message at a time, so if two people press together, one press counts and the other gets `tooLate`. One of the tests does exactly that.

Phones do not ask for updates. They watch one query, `viewParty`, and the room runs it again for each person after every change.

## Keeping the secret

The game is ruined if anybody can open the browser's developer tools and read the limit. So the secret is locked away twice.

The first lock is in the rules, where `viewFor(player)` builds a view that leaves the counter out. The second is Guardrayl's output schema, which lists every field that may leave the server. Anything not on the list is removed.

To see if the second lock does anything, Claude broke the first one on purpose for this post, in a copy of the code. The rules' own test failed straight away, because the view now contained this:

```json
"counter": { "count": 17, "limit": 20 }
```

But the test that reads every message sent to the phones still passed. TypeScript had not complained about the extra field, and Guardrayl had dropped it on the way out. Only when the counter was added to the schema as well did it reach a phone, and then that test failed too.

One smaller secret does get out. The button sometimes flashes -5 for a moment, and phones are told in advance when, so that they can show it on time. Somebody who tampers with the page could see it coming, but it says nothing about the counter.

## The screens: states you can list

On the phone, a Polyph store holds which screen you are on. Its states are the screens: `home`, `connecting`, `join`, `lobby`, `partyLobby`, `round`, `roundResult`, `final` and `gone`. In a party, the server decides what comes next, so each new view becomes an event:

```ts
// apps/web/src/play/Play.ts
const gameMoves = {
  roundChanged: { to: "round", assign: show },
  roundEnded: { to: "roundResult", assign: show },
  gameEnded: { to: "final", assign: show },
} as const;
```

The same idea works for something tiny. If you tap the big button just as it explodes, your tap could land on "Round 2" and skip the results. That button therefore starts in a state that ignores taps for 0.7 seconds:

```tsx
// apps/web/src/components/DeliberateButton.polyph.tsx
initial: "settling",
states: {
  settling: { after: { 700: { to: "ready" } } },
  ready: { on: { press: { effect: (_, { props }) => props.onPress() } } },
},
```

There is no timer to clean up and no `isReady` flag. If you change the first line to start in `ready`, Polyph's check notices that the other state is now pointless:

```text
DeliberateButton.polyph.tsx:14:5 - error POLYPH413: State "settling" can never be entered.
  why: No transition from "ready" leads to "settling", so its behavior never runs.
```

## The look: a theme is a typed object

![Two phones after an explosion. Bob's says "You blew it up!" and Ann's says "Bob blew it up!", under a red star with BOOM in it.](./go-on-press-it/boom.png)

The game looks like a doodle, but I want to be able to change that later. So the components own layout and sizes, and a theme owns colours, lettering, borders and corners.

The shared colours and fonts are VaporCSS variables, which a theme fills in:

```ts
// apps/web/src/look/variables.styles.ts
export const ink = defineVar(undefined);
export const paper = defineVar(undefined);
```

Everything else a theme must supply is a list of class names in a TypeScript interface. `defineStyles` returns class names too, so a theme's styles can be checked against that list:

```ts
// apps/web/src/themes/doodle/doodle.styles.ts
export const styles: ThemeStyles = defineStyles({
  mainButton: { background: INK, borderRadius: "22px 6px 26px 8px" },
  hurry: { textDecoration: "underline wavy 3px", textUnderlineOffset: "4px" },
  // ...
});
```

Forget `hurry`, the wavy line under the clock in the last ten seconds, and the type check fails with `Property 'hurry' is missing`. For now there is only one theme, so the real test is still to come.

## Where they meet

The three frameworks do not know about each other. What joins them is types:

1. Guardrayl writes a TypeScript file that describes every command and query, and the page uses it to call the server.
2. The page passes each new view to the Polyph store, whose events are typed.
3. Polyph components put VaporCSS class names in `class`, as they would with any other string.

One class, `PartySession`, connects a phone to its party. It passes taps one way and views the other, and decides nothing itself.

## What did not fit neatly

- **The rules sit outside Guardrayl's domain folder.** Guardrayl does not let domain code or operations import packages, and the page needs the same rules. So the game hides behind a port, and only the adapters touch it. Guardrayl's own domain only knows who is in the party and who is the host. That split turned out tidy, but it means Guardrayl's checks for domain code do not cover the most important code in the project. The rules have their own tests for that.
- **Small commands still need files.** The server has 31 files and just under 1,000 lines, including the examples. In `press`, the part that does something is three lines.
- **VaporCSS had to change first.** In version 0.6.0, a variable only worked in the file that defined it, so every style that used a theme colour had to sit in one shared file. Version 0.7.0 fixed that, and each style moved next to its component.

## What playing it changed

The brief said that every press adds 1 to the counter, and that one of the random events swaps your points with somebody else's. Then I played it. There was too little reason to let the points grow, so rushing became riskier. Losing a whole round's points to a random swap felt unfair, so that is switched off.

Those changes were to the rules package and to one file that holds every number in the game. When the server came later, it used the same rules and the same numbers, and had none of its own to keep in step.
