---
title: "One red button, three frameworks: building Go on, press it"
description: "How a party game for phones uses Guardrayl on the server, Polyph for the screens and VaporCSS for the look."
date: 2027-01-02
projects: [guardrayl, polyph, vaporcss]
---

[Go on, press it](https://pressit.lagbox.dev) is a party game for 3 to 12 people, each on their own phone. Everyone sees the same big red button. Press it and you win the points it shows. Each press also pushes up a hidden counter, and whoever pushes it to its limit blows up the button and loses everything they won that round.

![Two phones at the same moment. Ann has just pressed, so their button is a dotted outline that says "50, Out for 1 press". Bob's button is solid red, with "go on" written all around it.](./go-on-press-it/same-moment-two-phones.png)

The prize starts at 1 point and climbs to 100 in 12 seconds, so waiting pays, until somebody else gets there first. Rushing is dangerous too, because an early press adds more to the counter. After you press, you sit out while other people take their turn at being greedy.

When I [launched Guardrayl](../guardrayl-launch/), I wrote that I had not built anything of my own with it yet. This game is the first thing, and it also uses my other two projects: [Polyph](../../projects/polyph/) draws the screens, and [VaporCSS](../../projects/vaporcss/) styles them. I built it by working with and guiding Claude, and after playing it I changed the rules that felt dull or unfair.

You can [play it now](https://pressit.lagbox.dev): open it on your phone and share the link or the room code with at least two other people. You can also practise a simpler version alone, against computer players.

## Who does what

| Part | Built with | Its job |
| --- | --- | --- |
| The server | Guardrayl | Holds the rules, decides whose press came first, and decides what each phone may know |
| The screens | Polyph | Shows the right screen, and sends taps |
| The look | VaporCSS | Turns typed style objects into a CSS file at build time |

All the rules are in the server, in the folder that Guardrayl keeps for domain code. The screens do not know them. They share one thing with the server: a set of TypeScript types that describe what a phone may know about a game.

That raises a question. The prize on the button changes every few seconds, so who tells the phones? Nobody has to. Everything the button will show is decided when it locks, so the server sends it once, as a timetable: locked now, 1 point from this time, 3 points from that time, and so on. The phone looks up the current time in the list. The server never has to send "the prize is now 25" to twelve phones, and the phone never has to know why it is 25.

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

## The client: generated from the server

The page never builds a request by hand. Guardrayl already knows the input, the output and the errors of every command and query, so it writes them down for the page. One script does it:

```bash
guardrayl openapi > openapi.json
guardrayl rpc-types --file openapi.json --out ../web/src/party/api.ts
```

The result is a TypeScript file with one entry for each operation. This is the one for joining a party:

```ts
// apps/web/src/party/api.ts
joinParty: {
  input: {
    roomId: string;
    name: string;
    emoji: string;
  };
  output: {};
  errors: {
    partyNotFound: undefined;
    partyFull: undefined;
  };
};
```

For an ordinary HTTP API, the same file also has a ready-made `createClient()`. The game needs a connection that stays open, so it gives the generated types to the room client from `@guardrayl/rpc-client` instead:

```ts
const room = createRoomClient<Api>({ url, authorization, onStatus });
```

That client does two things. `room.call` runs a command once, and a tap on the button is one line:

```ts
room.call.party.press({ roomId: code });
```

`room.watch` follows a query. The phone gets the answer now, and again after every change:

```ts
room.watch.party.viewParty({ roomId: code }, (outcome) => {
  if (outcome.ok) show(outcome.data);
  else if (outcome.error === "notJoined") askForName();
  else if (outcome.error === "partyNotFound") showPartyGone();
});
```

I shortened these three from the real code, which also handles things like a room code that is already taken. If a phone loses its signal, the client connects again by itself, and the watch carries on.

An expected failure is a value here, not an exception. The page has to look at `outcome.ok` before it can use the data, and TypeScript knows which errors each operation can return. To try that out, I had Claude rename `partyFull` to `noRoomLeft` on the server and generate the file again. The page stopped compiling at the line that still looked for the old name:

```text
PartySession.ts(122,25): error TS2367: This comparison appears to be
  unintentional because the types [...] and '"partyFull"' have no overlap.
```

So once the file is generated again, a renamed error or a new required field on the server shows up as a type error in the page, not as a surprise in the middle of a game.

## The rules: no clock and no dice

The rules are ordinary TypeScript classes, such as `Game`, `Round` and `Button`. They cannot read the clock or roll a die. The time and the random numbers are passed in, so a test can play a whole round without waiting for it.

Guardrayl checks this. If I use `Math.random` inside `Round`, `guardrayl check` stops me:

```text
Round.ts:44:85 [no-domain-io] Domain modules must not use Math.random.
  fix: Pass generated IDs or random values in from a port.
```

`Date.now()` gets the same answer, and so does importing any package other than Guardrayl.

## Keeping the secret

The game is ruined if anybody can open the browser's developer tools and read the limit. So the secret is locked away twice.

The first lock is in the rules, where `viewFor(player)` builds a view that leaves the counter out. The second is Guardrayl's output schema, which lists every field that may leave the server. Anything not on the list is removed.

To see if the second lock does anything, I had Claude break the first one on purpose, in a copy of the code. The rules' own test failed straight away, because the view now contained this:

```json
"counter": { "count": 17, "limit": 20 }
```

But the test that reads every message sent to the phones still passed. Neither TypeScript nor `guardrayl check` had complained about the extra field, but Guardrayl had dropped it on the way out. Only when the counter was added to the schema as well did it reach a phone, and then that test failed too.

One smaller secret does get out. The button sometimes flashes -5 for a moment, and phones are told in advance when, so that they can show it on time. Somebody who tampers with the page could see it coming, but it says nothing about the counter.

## The screens: states you can list

On the phone, a Polyph store holds which screen you are on. Its states are the screens: `home`, `enterCode`, `connecting`, `join`, `lobby`, `partyLobby`, `round`, `roundResult`, `final` and `gone`. In a party, the server decides what comes next, so each new view becomes an event:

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

![Two phones after an explosion. Ann's says "You blew it up!" and Bob's says "Ann blew it up!", under a red star with BOOM in it.](./go-on-press-it/boom.png)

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

1. The page calls the server through the types that Guardrayl generates. The types of the game's view come straight from the server's domain folder, and a test checks that the page imports nothing else from there.
2. The page passes each new view to the Polyph store, whose events are typed.
3. Polyph components put VaporCSS class names in `class`, as they would with any other string.

One class, `PartySession`, connects a phone to its party. It passes taps one way and views the other, and decides nothing itself.

## What playing it changed

The brief said that every press adds 1 to the counter, and that one of the random events swaps your points with somebody else's. Then I played it. There was too little reason to let the points grow, so rushing became riskier. Losing a whole round's points to a random swap felt unfair, so that is switched off.

Those changes were to the rules and to one file of numbers. Tests play hundreds of random games with both, and check that points never go below 0 and that only a press can blow up the button.
