# web-kit: the shared painter for browser pages

Draws what an app's core describes (the [`screens`](../screens/MODULE.md) module) in the browser. It is the twin of the painter in
[`compose-kit`](../compose-kit/MODULE.md) (`turbonzl.kit.paint`): the same parts, sizes, springs, menus and dock. Plain TypeScript, no framework, no words and no
rules of its own. **Edit it here only.**

## Using it

The page loads the theme engine as usual (`themes/`: `base.css`, the themes, `start()`), then `looks.css` and `paint.css`, and:

```ts
import { Frame } from './paint/frame.ts';
const frame = new Frame(document.body, host);   // host: the words, icons, send, visit (see frame.ts and desk.ts)
frame.show(window, said);                       // the core's window, after every action
```

The frame lays itself over the whole window. It changes what is there instead of drawing anew, so that a field being typed in keeps the cursor.

## What comes from where

- Colours and the look of buttons, cards, fields, sliders and glass bars: the theme (`themes/`), by its classes. An installed extra look works too.
- Sizes and springs of the six styles: `looks.css`, written by `looks.mjs` from the Compose kit's `looks.json`. Run it again when that changes.
- The names of parts and words: `names.ts`, written by the screens module. A kind the painter does not draw does not compile.

## Checking it

`check/web` draws every example of the screens module: `build.sh <dir>`, then `shots.cjs <dir> <out>` for pictures in the six styles and `gate.cjs <dir>`, which uses
everything on every example and fails on a field the painter never read, or an error.
