/**
 * Feedback toolbar. Off until the app's Settings switch turns it on. Pen and pin-with-a-note marks are kept per page; the
 * session is a draft in localStorage (survives a reload) until "Send" uploads it to a private GitHub repo.
 *
 *   const fb = createFeedback({ app: 'TurboMusic', settings: () => ({ enabled, repo, token }), capture });
 *   fb.refresh();   // call when the setting changes
 *
 * `capture` turns the page into a PNG data URL (apps pass html-to-image's `toPng`); without it the upload has notes and marks only.
 * The token is a fine-grained GitHub token with Contents: read and write on the feedback repo only. It is the owner's, kept on the device.
 */
import { emptySession, parseRepo, toBase64, uploadPlan, type Mark, type Session } from './feedbackPure.ts';

export interface FeedbackSettings { enabled: boolean; repo: string; token: string }
export interface FeedbackOptions {
  app: string;
  settings: () => FeedbackSettings;
  capture?: (el: HTMLElement) => Promise<string>;
  /** The page key for a mark (default: the path and query). */
  page?: () => string;
  storageKey?: string;
}

const css = `
.fb-bar{position:fixed;z-index:2147483000;right:12px;bottom:84px;display:flex;gap:4px;padding:6px;border-radius:14px;background:rgba(20,20,26,.92);color:#fff;font:13px system-ui;box-shadow:0 6px 24px rgba(0,0,0,.45);align-items:center}
.fb-bar button{all:unset;cursor:pointer;padding:6px 10px;border-radius:9px}.fb-bar button:hover,.fb-bar button[data-on=true]{background:rgba(255,255,255,.18)}
.fb-bar .fb-count{opacity:.7;padding:0 6px}.fb-ov{position:fixed;inset:0;z-index:2147482990;cursor:crosshair;touch-action:none}
.fb-pin{position:fixed;z-index:2147482995;width:22px;height:22px;margin:-11px 0 0 -11px;border-radius:50%;background:#e5484d;color:#fff;font:700 12px/22px system-ui;text-align:center;box-shadow:0 2px 8px rgba(0,0,0,.5);cursor:pointer}
.fb-note{position:fixed;z-index:2147483001;width:240px;padding:8px;border-radius:12px;background:#1b1b22;color:#fff;box-shadow:0 8px 28px rgba(0,0,0,.5);font:13px system-ui}
.fb-note textarea{width:100%;box-sizing:border-box;height:70px;border-radius:8px;border:1px solid #444;background:#111;color:#fff;padding:6px;font:inherit}
.fb-note button{all:unset;cursor:pointer;padding:5px 10px;border-radius:8px;background:rgba(255,255,255,.15);margin:6px 6px 0 0}
.fb-toast{position:fixed;z-index:2147483002;left:50%;bottom:24px;transform:translateX(-50%);padding:8px 14px;border-radius:10px;background:#1b1b22;color:#fff;font:13px system-ui}`;

export function createFeedback(o: FeedbackOptions) {
  const key = o.storageKey ?? 'turbo.feedbackDraft';
  const page = o.page ?? (() => location.pathname + location.search);
  let session: Session = load();
  let bar: HTMLElement | null = null, overlay: HTMLCanvasElement | null = null, mode: 'pen' | 'pin' | null = null;
  const pins = new Map<Mark, HTMLElement>();

  function load(): Session { try { const s = JSON.parse(localStorage.getItem(key) ?? ''); if (s && s.app === o.app && Array.isArray(s.marks)) return s; } catch { /* none */ } return emptySession(o.app); }
  const save = () => { try { localStorage.setItem(key, JSON.stringify(session)); } catch { /* full */ } };
  const toast = (t: string) => { const d = document.createElement('div'); d.className = 'fb-toast'; d.textContent = t; document.body.append(d); setTimeout(() => d.remove(), 3500); };
  const count = () => session.marks.length;

  function el<K extends keyof HTMLElementTagNameMap>(tag: K, cls: string, text?: string) { const e = document.createElement(tag); e.className = cls; if (text) e.textContent = text; return e; }

  function describe(target: Element | null): string | undefined {
    if (!target || !(target instanceof HTMLElement)) return undefined;
    const id = target.id ? `#${target.id}` : '';
    const cls = typeof target.className === 'string' ? target.className.split(/\s+/).filter(Boolean).slice(0, 2).map((c) => `.${c}`).join('') : '';
    return `${target.tagName.toLowerCase()}${id}${cls}`;
  }

  function drawPins() {
    pins.forEach((e) => e.remove()); pins.clear();
    let n = 0;
    for (const m of session.marks) {
      if (m.page !== page()) continue;
      n++;
      if (m.kind === 'pin') {
        const p = el('div', 'fb-pin', String(n)); p.style.left = `${m.x}px`; p.style.top = `${m.y}px`; p.title = m.note ?? '';
        p.onclick = () => editNote(m, p); document.body.append(p); pins.set(m, p);
      }
    }
  }

  function editNote(m: Mark, anchor: HTMLElement) {
    const box = el('div', 'fb-note'); const ta = document.createElement('textarea'); ta.value = m.note ?? ''; ta.placeholder = 'What should change here?';
    const ok = el('button', '', 'Save'), del = el('button', '', 'Delete');
    box.append(ta, ok, del);
    const r = anchor.getBoundingClientRect(); box.style.left = `${Math.min(r.left, innerWidth - 256)}px`; box.style.top = `${Math.min(r.bottom + 8, innerHeight - 160)}px`;
    ok.onclick = () => { m.note = ta.value; save(); box.remove(); drawPins(); refresh(); };
    del.onclick = () => { session.marks = session.marks.filter((x) => x !== m); save(); box.remove(); drawPins(); refresh(); };
    document.body.append(box); ta.focus();
  }

  function stopOverlay() { overlay?.remove(); overlay = null; mode = null; renderBar(); }

  function startOverlay(m: 'pen' | 'pin') {
    stopOverlay(); mode = m;
    const c = el('canvas', 'fb-ov'); c.width = innerWidth; c.height = innerHeight; document.body.append(c); overlay = c;
    const ctx = c.getContext('2d')!; ctx.lineWidth = 3; ctx.lineCap = 'round'; ctx.strokeStyle = '#e5484d';
    let cur: [number, number][] | null = null;
    c.onpointerdown = (e) => {
      if (m === 'pin') {
        c.style.pointerEvents = 'none';
        const under = document.elementFromPoint(e.clientX, e.clientY); c.style.pointerEvents = '';
        const mark: Mark = { kind: 'pin', page: page(), x: e.clientX, y: e.clientY, note: '', element: describe(under) };
        session.marks.push(mark); save(); drawPins(); stopOverlay(); refresh();
        const p = pins.get(mark); if (p) editNote(mark, p);
        return;
      }
      cur = [[e.clientX, e.clientY]]; c.setPointerCapture(e.pointerId); ctx.beginPath(); ctx.moveTo(e.clientX, e.clientY);
    };
    c.onpointermove = (e) => { if (!cur) return; cur.push([e.clientX, e.clientY]); ctx.lineTo(e.clientX, e.clientY); ctx.stroke(); };
    c.onpointerup = () => {
      if (cur && cur.length > 1) { session.marks.push({ kind: 'pen', page: page(), points: cur.filter((_, i) => i % 2 === 0 || i === cur!.length - 1) }); save(); refresh(); }
      cur = null;
    };
    renderBar();
  }

  /** Draws saved pen strokes of this page onto a canvas; used for the screenshot overlay. */
  function strokesCanvas(): HTMLCanvasElement {
    const c = el('canvas', ''); c.width = innerWidth; c.height = innerHeight; const ctx = c.getContext('2d')!;
    ctx.lineWidth = 3; ctx.lineCap = 'round'; ctx.strokeStyle = '#e5484d';
    for (const m of session.marks) if (m.page === page() && m.kind === 'pen' && m.points) { ctx.beginPath(); m.points.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.stroke(); }
    return c;
  }

  async function shootPage() {
    if (!o.capture || !session.marks.some((m) => m.page === page())) return;
    try {
      const base = await o.capture(document.body);
      const img = new Image(); await new Promise<void>((res, rej) => { img.onload = () => res(); img.onerror = () => rej(new Error('image')); img.src = base; });
      const c = el('canvas', ''); c.width = img.naturalWidth || innerWidth; c.height = img.naturalHeight || innerHeight; const ctx = c.getContext('2d')!;
      ctx.drawImage(img, 0, 0, c.width, c.height);
      const k = c.width / innerWidth; ctx.scale(k, k);
      ctx.drawImage(strokesCanvas(), 0, 0);
      let n = 0;
      for (const m of session.marks) if (m.page === page() && m.kind === 'pin') { n++; ctx.fillStyle = '#e5484d'; ctx.beginPath(); ctx.arc(m.x!, m.y!, 11, 0, 7); ctx.fill(); ctx.fillStyle = '#fff'; ctx.font = 'bold 12px system-ui'; ctx.textAlign = 'center'; ctx.fillText(String(n), m.x!, m.y! + 4); }
      const png = c.toDataURL('image/png');
      session.pages = session.pages.filter((p) => p.page !== page()); session.pages.push({ page: page(), png }); save();
    } catch { toast('Could not take a screenshot of this page; the notes are still saved.'); }
  }

  async function send() {
    const s = o.settings(); const r = parseRepo(s.repo);
    if (!r || !s.token) { toast('Set the feedback repository and token in Settings first.'); return; }
    await shootPage();
    const when = new Date(); const files = uploadPlan(session, when);
    try {
      for (const f of files) {
        const res = await fetch(`https://api.github.com/repos/${r.owner}/${r.repo}/contents/${f.path.split('/').map(encodeURIComponent).join('/')}`, {
          method: 'PUT', headers: { Authorization: `Bearer ${s.token}`, Accept: 'application/vnd.github+json', 'Content-Type': 'application/json' },
          body: JSON.stringify({ message: `feedback: ${o.app} ${f.path.split('/')[1]}`, content: f.base64 ? f.content : toBase64(f.content) }),
        });
        if (!res.ok) throw new Error(`${res.status} ${(await res.text()).slice(0, 120)}`);
      }
      session = emptySession(o.app); save(); drawPins(); refresh(); toast('Feedback sent.');
    } catch (e) { toast(`Not sent (the draft is kept): ${(e as Error).message}`); }
  }

  function renderBar() {
    if (!bar) return;
    bar.textContent = '';
    const b = (label: string, on: boolean, fn: () => void) => { const x = el('button', '', label); x.dataset.on = String(on); x.onclick = fn; bar!.append(x); };
    b('Draw', mode === 'pen', () => (mode === 'pen' ? stopOverlay() : startOverlay('pen')));
    b('Note', mode === 'pin', () => (mode === 'pin' ? stopOverlay() : startOverlay('pin')));
    b('Undo', false, () => { session.marks.pop(); save(); drawPins(); refresh(); });
    bar.append(el('span', 'fb-count', `${count()} mark${count() === 1 ? '' : 's'}`));
    b('Send', false, () => void send());
    b('Discard', false, () => { if (confirm('Throw away this feedback draft?')) { session = emptySession(o.app); save(); drawPins(); refresh(); } });
  }

  function refresh() {
    const on = o.settings().enabled;
    if (on && !bar) {
      const st = el('style', ''); st.id = 'fb-style'; st.textContent = css; document.head.append(st);
      bar = el('div', 'fb-bar'); document.body.append(bar); drawPins();
    }
    if (!on && bar) { stopOverlay(); bar.remove(); bar = null; pins.forEach((e) => e.remove()); pins.clear(); document.getElementById('fb-style')?.remove(); }
    renderBar();
  }
  const onNav = () => { if (bar) drawPins(); };
  if (typeof window !== 'undefined') { window.addEventListener('popstate', onNav); window.addEventListener('hashchange', onNav); }
  return { refresh, send, session: () => session, pageChanged: onNav };
}
