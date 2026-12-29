#!/usr/bin/env node
// Holds an app to the shared screens (native/screens, the engine's `screens` module). Ends with 1 and a list when something is wrong.
//   node scripts/screens-gate.mjs [--engine <checkout>]
// Copies: every file of the modules under `copies` in native/screens.json is as the engine has it at the commit in .turboengine.json.
// Words: no painter under `painters` says something of its own. What it may say stands under `says` with the reason.
// The compiler and `cargo test` do the rest (kinds, layouts, features): see native/screens/README.md.
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { spawnSync } from 'node:child_process';

/** Every string in a source file, with what stands before it on its line and whether it is worth a look. Kotlin, TypeScript and Rust alike. */
export function strings(src) {
  const out = []; let i = 0, line = 1;
  const skip = (to) => { while (i < to) { if (src[i] === '\n') line++; i++; } };
  while (i < src.length) {
    const c = src[i], two = src.slice(i, i + 2);
    if (two === '//') { const e = src.indexOf('\n', i); skip(e < 0 ? src.length : e); continue; }
    if (two === '/*') { const e = src.indexOf('*/', i + 2); skip(e < 0 ? src.length : e + 2); continue; }
    if (src.startsWith('"""', i)) { const e = src.indexOf('"""', i + 3); out.push({ line, text: src.slice(i + 3, e), before: src.slice(Math.max(0, i - 60), i) }); skip(e + 3); continue; }
    if (c === "'" && !/^'(\\.|[^\\'\n])*'/.test(src.slice(i, i + 4000))) { i++; continue; } // a lifetime in Rust
    if (c === '"' || c === "'" || c === '`') {
      const at = i, from = line; let text = '', deep = 0; i++;
      while (i < src.length) {
        if (src[i] === '\\') { text += src[i + 1] === 'n' ? '\n' : src[i + 1]; i += 2; continue; }
        if (!deep && src[i] === c) break;
        if (!deep && src.startsWith('${', i) && c !== "'") { deep = 1; i += 2; text += '\0'; continue; }
        if (deep) { if (src[i] === '{') deep++; else if (src[i] === '}') deep--; i++; continue; }
        if (src[i] === '\n') { if (c !== '`') break; line++; }
        text += src[i++];
      }
      i++; out.push({ line: from, text, before: src.slice(Math.max(0, src.lastIndexOf('\n', at) + 1, at - 60), at) }); continue;
    }
    if (c === '\n') line++; i++;
  }
  return out;
}
/** Where a string is shown or read out whatever it looks like. */
const SHOWN = /(\bText\(|contentDescription\s*=|stateDescription\s*=|onClickLabel\s*=|textContent\s*=|ariaLabel\s*=|aria-label['"]?\s*[,:=]|\.title\s*=|placeholder\s*=|\.label\(|\.heading\(|on_hover_text\()\s*(if\s*\([^"']*\)\s*)?$/;
/** What a person would read in it, or nothing. */
export function said({ text, before }) {
  const t = text.replace(/\0|\$[A-Za-z_]\w*|\{[^{}]*\}/g, ' ').replace(/\s+/g, ' ').trim();
  if (!/\p{L}{2}/u.test(t)) return '';
  if (SHOWN.test(before) || / else $/.test(before) && /(contentDescription|stateDescription)\s*=/.test(before)) return t;
  if (/^[\w.$/:#-]+$/.test(t)) return /^\p{Lu}\p{Ll}{2,}[:…!?]?$/u.test(t) && !/(==|!=|valueOf\(|\bto)\s*$/.test(before) ? t : '';  // one word: only one that starts like a sentence
  return /^\p{Lu}?[\p{L}\p{N}'’,.!?:…-]+( [\p{L}\p{N}'’,.!?:…-]+)+$/u.test(t) && /\p{Lu}|[.!?…]$/u.test(t) ? t : '';
}
const files = (p) => statSync(p).isDirectory() ? readdirSync(p).flatMap((f) => files(join(p, f))) : /\.(kt|ts|tsx|rs)$/.test(p) ? [p] : [];

/** The faults of an app, as lines. */
export function words(app, list) {
  const out = [], may = list.says ?? {}, used = new Set();
  for (const [t, why] of Object.entries(may)) if (!String(why).trim()) out.push(`"${t}" may be said without a reason`);
  for (const p of list.painters ?? []) { const at = join(app, p); if (!existsSync(at)) { out.push(`painter ${p} is not there`); continue; }
    for (const f of files(at)) for (const s of strings(readFileSync(f, 'utf8'))) { const t = said(s); if (!t) continue; if (t in may) used.add(t); else out.push(`${relative(app, f)}:${s.line} says "${t}" by itself. Take it from the core (Words), or put it under "says" in native/screens.json with the reason`); } }
  for (const t of Object.keys(may)) if (!used.has(t)) out.push(`"${t}" stands under "says", but no painter says it any more`);
  return out;
}
/** Where the app keeps a file of the engine: `moved` names files or whole folders. */
export const place = (moved, f) => { if (moved?.[f]) return moved[f]; const d = Object.keys(moved ?? {}).filter((k) => f.startsWith(k + '/')).sort((a, b) => b.length - a.length)[0]; return d ? moved[d] + f.slice(d.length) : f; };
/** Where the engine may keep a module. */
export const FOLDERS = ['core', 'optional-modules', 'leaving', 'modules'];
export async function copies(app, list, pin, read) {
  const out = [];
  for (const m of list.copies ?? ['screens']) {
    if (!pin.modules?.includes(m)) { out.push(`${m} is not under "modules" in .turboengine.json`); continue; }
    let at = null, mod = null; for (const d of FOLDERS) if ((mod = await read(`${d}/${m}/module.json`))) { at = `${d}/${m}`; break; } if (!mod) { out.push(`the engine has no ${m} at ${pin.engine.ref}`); continue; }
    const files = JSON.parse(mod).files, theirs = await Promise.all(files.map((f) => read(`${at}/files/${f}`)));
    files.forEach((f, i) => { const p = place(pin.moved, f), at = join(app, p); if (!existsSync(at)) out.push(`${p} of ${m} is missing`); else if (!theirs[i] || !readFileSync(at).equals(theirs[i])) out.push(`${p} is not as the engine has it. Change it in the engine, not here`); });
  }
  return out;
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const app = join(dirname(fileURLToPath(import.meta.url)), '..'), json = (f) => JSON.parse(readFileSync(join(app, f), 'utf8'));
  const list = json('native/screens.json'), pin = json('.turboengine.json');
  const i = process.argv.indexOf('--engine'), engine = i > 0 ? resolve(process.argv[i + 1]) : null, ref = pin.engine.ref;
  // straight from the commit: a clone takes minutes on a slow line. Only a 404 means that it is not there; anything else must not pass for a fault of the app
  const online = async (p, again = 3) => { const r = await fetch(`https://raw.githubusercontent.com/${pin.engine.repo}/${ref}/${p}`).catch((e) => ({ status: String(e.cause ?? e) })); if (r.status === 200) return Buffer.from(await r.arrayBuffer()); if (r.status === 404) return null; if (again) { await new Promise((ok) => setTimeout(ok, 2000)); return online(p, again - 1); } console.error(`The engine could not be read (${r.status}): ${p}`); process.exit(2); };
  const local = async (p) => { const r = spawnSync('git', ['-C', engine, 'show', `${ref}:${p}`], { maxBuffer: 1 << 28 }); return r.status === 0 ? r.stdout : null; };
  const wrong = [...await copies(app, list, pin, engine ? local : online), ...words(app, list)];
  for (const w of wrong) console.log(`- ${w}`);
  console.log(wrong.length ? `${wrong.length} wrong` : 'The copies are as the engine has them, and no painter has words of its own.');
  process.exit(wrong.length ? 1 : 0);
}
