// Adds the page "bench" to the examples: the parts a finger does something to, together with a dock, so that the Compose and the web painter can be
// given the same gestures and compared picture by picture. node check/bench.mjs examples.json
import { readFileSync, writeFileSync } from 'node:fs';

const file = process.argv[2], all = JSON.parse(readFileSync(file, 'utf8'));
const of = (name) => all.examples.find((e) => e.name === name).window;
const part = (name) => of(name).screen.sections[0].parts[0];
const act = part('part switch').act;
const row = { id: 'held', mark: 'none', part: 'line', title: 'Held row', menu: of('more rows').screen.sections[0].parts.find((p) => p.menu).menu };
const card = (id, parts) => ({ id, area: 'side', set: 'card', title: '', wide: true, parts });
const tab = (id, label) => ({ id, label, icon: 'check', count: '' });
all.examples.push({ name: 'bench', window: {
  key: 'bench', depth: 0, tab: 'home', running: [], tabs: [tab('home', 'Home'), tab('parts', 'Parts'), tab('more', 'More')],
  screen: { title: 'Bench', sections: [card('a', [part('part switch'), part('part slider')]), card('b', [part('part buttons'), part('part pick')]), card('c', [row, { part: 'buttons', buttons: [{ act, label: 'Plain', enabled: true, tone: 'plain', wide: false }] }])] },
} });
writeFileSync(file, JSON.stringify(all));
