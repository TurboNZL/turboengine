// The first screen of an app that has to be connected first. The painter draws it; how far it is, and every sentence about this app, comes from the core.
import { h, still, type Kid, type V } from './dom.ts';
import { say, type Desk, type J } from './desk.ts';
import type { Step } from './names.ts';
import { button, glyph, kit, parts } from './parts.ts';

/** The app's things go round its emblem: gathered and faster while it works, out of sight when it is done, nearly still when it failed. */
function round(box: HTMLElement): void {
  let turn = 0, near = 1, v = 0, last = 0, time = 0; const things = () => [...box.querySelectorAll<HTMLElement>('.pt-thing')];
  const lay = () => { const w = box.clientWidth, high = box.clientHeight, r = Math.min(126, Math.max(56, Math.min(w, high) * 0.3)), all = things(), inner = Math.ceil(all.length / 2), glass = !!box.closest('[data-look="liquid"]'); box.style.setProperty('--heart', `${r * 2}px`);
    all.forEach((e, i) => { const close = i % 2 === 0, many = close ? inner : all.length - inner, a = (2 * Math.PI * (i >> 1)) / many + (close ? 0 : Math.PI / inner) + turn - 0.5, far = r * (close ? (glass ? 0.98 : 1.24) : 1.66) * near, s = Math.min(1, Math.max(0.6, r / 118)), most = (w / 2 - e.offsetWidth * s * 0.56 - 4) * Math.max(1, near), x = Math.cos(a) * Math.min(far * (close ? 1 : 0.94), most), y = Math.sin(a) * far * (close ? 1 : 0.9) + Math.sin(time * 0.9 + i * 1.7) * 5;
      e.style.transform = `translate(-50%, -50%) translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) rotate(${(Math.sin(time * 0.5 + i) * 8).toFixed(1)}deg) scale(${s.toFixed(3)})`; e.style.opacity = String(Math.min(1, Math.max(0, (high / 2 - y - e.offsetHeight * 0.4) / (e.offsetHeight * 0.5))) * Math.min(1, Math.max(0, 2.4 - near))); }); };
  const go = (now: number) => { if (!box.isConnected) return; const dt = last ? Math.min((now - last) / 1000, 1 / 15) : 0; last = now; const step = box.dataset.step as Step, [to, pace] = ({ welcome: [1, 0.1], working: [0.8, 0.9], done: [2.6, 0.5], failed: [1, 0.03] } as Record<Step, [number, number]>)[step], k = step === 'done' ? 30 : 90, d = step === 'done' ? 1 : 0.6; v += ((to - near) * k - 2 * d * Math.sqrt(k) * v) * dt; near += v * dt; turn += dt * pace; time += dt; lay(); requestAnimationFrame(go); };
  requestAnimationFrame(() => { if (still()) { lay(); new ResizeObserver(lay).observe(box); } else go(0); });
}

/** `other`: the app's own fields, for the few who need them; `wrong`: what is wrong with a typed code, or null. */
export function joining(j: J, d: Desk, emblem: string, wrong: (code: string) => string | null, look: string): { page: V; sheet: V | null; close: () => void } {
  const w = d.k.words, step = j.step as Step, use = (what: string, v?: unknown) => d.use(j[what], v), open = d.recall<string>('join open', ''), show = (s: string) => () => d.note('join open', s), fold = d.recall('join fold', false);
  const [title, text] = ({ welcome: [say(w.welcome, j.app), j.line], working: j.found ? [j.found, w.found] : [w.looking, w.connecting], done: [w.done, say(w.ready, j.found ?? '')], failed: [w.failed, j.why ?? ''] } as Record<Step, [string, string]>)[step];
  const big = (label: string, act: () => void, lead?: Kid): V => h('button.pt-btn.pt-primary.pt-huge', { type: 'button', onclick: act }, lead, h('span', null, label)), quiet = (label: string, run: () => void, on?: boolean): V => h('button.pt-way', { key: label, type: 'button', 'aria-expanded': on == null ? null : String(on), onclick: run }, label);
  const page = h('div.pt-join', { key: 'join' }, h('div.pt-orbit', { 'data-step': step, 'aria-hidden': 'true', made: (e: Element) => round(e as HTMLElement) }, ((j.icons ?? []) as string[]).map((i, n) => { const x = d.k.icon(i); return x ? h('span.pt-thing', { key: `${i} ${n}`, class: n % 2 ? 'pt-outer' : '', style: `--n:${n % 4}` }, glyph(x, n % 2 ? 24 : 29)) : null; }), h('span.pt-heart', { class: step === 'done' ? 'pt-in' : '' }, h('i', null), h('span', { html: emblem }), h('b', null, kit('check', 34)))),
    h('div.pt-says', { key: step, made: step === 'done' ? () => setTimeout(() => use('opened', look), still() ? 900 : 1500) : undefined },
      h('div', { role: step === 'welcome' ? null : 'status' }, h('h1.pt-welcome', null, title), h('p.pt-body.pt-muted', null, text)),
      step === 'welcome' ? [j.scan ? big(w.scan, () => use('scan'), kit('scan', 22)) : null, h('div.pt-ways', null, j.code ? quiet(w.type_code, show('code')) : null, (j.how ?? []).length ? quiet(w.find_code, show('how')) : null)] : null,
      step === 'failed' ? [j.help ? big(j.fix || w.back, () => use('help')) : null, j.back ? quiet(w.back, () => use('back')) : null, j.detail ? quiet(w.details, () => d.note('join fold', !fold), fold) : null, fold && j.detail ? h('div.pt-surface.pt-detail', null, h('code', null, j.detail), h('button.pt-btn.pt-text', { type: 'button', onclick: () => use('copy', j.detail) }, w.copy)) : null] : null));
  let sheet: V | null = null; const bad = d.recall<string>('join wrong', '');
  if (step === 'welcome' && open === 'code') { const now = d.fields['join-code'] ?? '', go = () => { const no = wrong(now); d.note('join wrong', no ?? ''); if (!no) { d.note('join open', ''); use('code', now); } };
    sheet = h('div.pt-stack', { key: w.type_code, 'data-title': w.type_code, style: '--gap:12px' }, h('span.pt-field', null, h('input.pt-input', { id: 'field-join-code', type: 'text', value: now, placeholder: ' ', autocomplete: 'off', autocapitalize: 'none', spellcheck: 'false', 'aria-invalid': bad ? 'true' : null, oninput: (e: Event) => { d.fields['join-code'] = (e.target as HTMLInputElement).value; d.note('join wrong', ''); d.again(); }, onkeydown: (e: KeyboardEvent) => { if (e.key === 'Enter' && now.trim()) go(); } }), h('label', { for: 'field-join-code' }, w.code)), bad ? h('p.pt-medium.pt-bad', { role: 'alert' }, bad) : null, button({ label: w.use_code, tone: 'strong', enabled: !!now.trim(), wide: true }, d, { onclick: go }),
      (j.other ?? []).length ? h('details.pt-other', null, h('summary', null, w.other), h('div.pt-stack', { style: '--gap:12px' }, parts(j.other, d))) : null); }
  if (step === 'welcome' && open === 'how') sheet = h('ol.pt-how', { key: w.find_code, 'data-title': w.find_code }, (j.how as string[]).map((t, i) => h('li', null, h('span.pt-nth', null, String(i + 1)), h('span.pt-body', null, t))));
  return { page, sheet, close: show('') };
}
