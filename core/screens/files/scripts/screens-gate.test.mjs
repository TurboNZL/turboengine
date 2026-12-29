// node --test scripts/screens-gate.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { copies, place, said, strings, words } from './screens-gate.mjs';

const heard = (src) => strings(src).map(said).filter(Boolean);
test('what a painter says by itself is heard', () => {
  assert.deepEqual(heard('Glyph(x, "Chosen", m)'), ['Chosen']);
  assert.deepEqual(heard('stateDescription = if (ticked) "ticked" else "not ticked"'), ['ticked', 'not ticked']);
  assert.deepEqual(heard('Stepper(t, of, "Less: $of", "${s.optInt("number")}")'), ['Less:']);
  assert.deepEqual(heard('b.setAttribute("aria-label", "close it")'), ['close it']);
  assert.deepEqual(heard("el.textContent = 'nothing'"), ['nothing']);
});
test('names, keys and ids are not words', () => {
  assert.deepEqual(heard('s.text("title"); key("rows $from"); item("line ${l.text("id")}"); "$id title"; it.has("ask") // "Not this either"\n fn a<\'a>(x: &\'a str) {} "app.turbopantry"; "#ffffff"; Tone.valueOf("Strong"); x == "Enter"'), []);
});
test('an app is held to its list', async () => {
  const app = mkdtempSync(join(tmpdir(), 'gate-')); mkdirSync(join(app, 'ui')); writeFileSync(join(app, 'ui/P.kt'), 'Text("Hello")\nText("Bye")\n');
  assert.equal(words(app, { painters: ['ui'], says: { Hello: 'a test', Bye: 'a test' } }).length, 0);
  const w = words(app, { painters: ['ui', 'gone'], says: { Hello: ' ', Old: 'was there once' } }); assert.equal(w.length, 4); assert.match(w[1], /P\.kt:2 says "Bye"/);
  const engine = { 'modules/screens/module.json': '{"files":["ui/P.kt","ui/Q.kt"]}', 'modules/screens/files/ui/P.kt': 'Text("Hello")\n' }; const read = (p) => engine[p] == null ? null : Buffer.from(engine[p]);
  const c = await copies(app, {}, { engine: { ref: 'x' }, modules: ['screens'] }, read); assert.match(c[0], /not as the engine has it/); assert.match(c[1], /missing/);
  assert.match((await copies(app, {}, { engine: { ref: 'x' }, modules: [] }, read))[0], /not under/);
  assert.equal(place({ 'apps/android/kit': 'native/android/kit' }, 'apps/android/kit/a/B.kt'), 'native/android/kit/a/B.kt'); assert.equal(place({}, 'a'), 'a');
});
