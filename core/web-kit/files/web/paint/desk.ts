// What a painter is given and what it remembers. It has no words and no rules of its own: both are the core's.
import type { Words } from './names.ts';
import type { Palette } from './theme.ts';

/** A piece of a description. Which kinds there are is checked by the compiler (names.ts), which fields are read by the gate. */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type J = Record<string, any>;

/** The look as it is kept, not as it is worn: for the panel that changes it. */
export interface Wearing { style: string; palette: string; follow: boolean; palettes: Palette[]; looks: { id: string; label: string }[] }

/** `from`: what was pressed, or the spot of a finger. `items`: the lines as they are now. `face`: the button is glass of its own, and turns into the menu. */
export interface MenuSpec { from: Element | DOMRect; items: () => J[]; title?: string; glassy?: boolean }

/**
 * What the painter cannot know by itself. `icon`: the inside of a 24 x 24 drawing for a name of the app's list. `code`: the dark squares of a square code, row by row.
 * `own`: fills an element with a part the app has of its own; answers how to take it away.
 */
export interface Kitchen { words: Words; icon: (name: string) => string | null; wearing: () => Wearing; code: (text: string) => boolean[][]; own: (name: string, box: HTMLElement) => (() => void) | void; menu: (m: MenuSpec) => void }

/** The word with what it is about put in. */
export const say = (word: string, of: string): string => word.replace('{}', of);

/** What one page or sheet remembers while it shows: the text of its fields, an action waiting for its yes, and small things like "this text is open". */
export class Desk {
  fields: Record<string, string> = {};
  waiting: { act: J; value: unknown } | null = null;
  /** A long list with headings that is open, to choose from. */
  picking: J | null = null;
  private small = new Map<string, unknown>();
  readonly k: Kitchen; private send: (act: J, value: unknown, fields: Record<string, string>) => void; readonly again: () => void;
  constructor(k: Kitchen, send: (act: J, value: unknown, fields: Record<string, string>) => void, again: () => void) { this.k = k; this.send = send; this.again = again; }
  use(act: J | undefined | null, value?: unknown): void { if (!act) return; if (act.ask) { this.waiting = { act, value }; this.again(); } else this.send(act, value, { ...this.fields }); }
  /** After the question; what was typed in it is gone afterwards. */
  answer(act: J, value: unknown, ask: J): void { this.waiting = null; this.send(act, value, { ...this.fields }); if (ask.field) delete this.fields[ask.field.id]; this.again(); }
  recall<T>(id: string, first: T): T { return this.small.has(id) ? (this.small.get(id) as T) : first; }
  note(id: string, v: unknown): void { if (this.small.get(id) !== v) { this.small.set(id, v); this.again(); } }
}

/**
 * A steady name for each of these parts, the same in the next description: its own id, its field's id, or its kind with what it does. By it a part is found again and
 * changed; one that is drawn anew instead can neither slide nor move. Two that would have the same one are counted.
 */
export function steady(all: J[]): string[] {
  const seen = new Map<string, number>();
  return all.map((p) => {
    const own = p.id || p.field?.id || ''; const name = own ? `${p.part} ${own}` : p.act?.act ? `${p.part} ${p.act.act} ${JSON.stringify(p.act.of ?? '')}` : `${p.part} ${p.label ?? ''}`;
    const n = (seen.get(name) ?? 0) + 1; seen.set(name, n); return n === 1 ? name : `${name} #${n}`;
  });
}
