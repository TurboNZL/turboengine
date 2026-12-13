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
  /** Extra facts about how the app looks right now (look, colours, size); stored with the notes of each page. */
  context?: () => Record<string, string>;
  storageKey?: string;
  /** Called when Discard is pressed with no marks: the toolbar has nothing to throw away, so the app closes it (switches it off). */
  onClose?: () => void;
}

const css = `
.fb-bar{position:fixed;z-index:2147483000;right:12px;bottom:84px;display:flex;gap:4px;padding:6px;border-radius:14px;background:rgba(20,20,26,.92);color:#fff;font:13px system-ui;box-shadow:0 6px 24px rgba(0,0,0,.45);align-items:center}
.fb-bar button{all:unset;cursor:pointer;padding:6px 10px;border-radius:9px}.fb-bar button:hover,.fb-bar button[data-on=true]{background:rgba(255,255,255,.18)}
.fb-bar{user-select:none}.fb-bar .fb-grip{cursor:grab;padding:6px 4px;opacity:.6;touch-action:none;user-select:none}.fb-bar .fb-grip:active{cursor:grabbing}.fb-bar .fb-count{opacity:.7;padding:0 6px}.fb-ov{position:fixed;inset:0;z-index:2147482990;cursor:crosshair;touch-action:none}
.fb-pin{position:fixed;z-index:2147482995;width:22px;height:22px;margin:-11px 0 0 -11px;border-radius:50%;background:#e5484d;color:#fff;font:700 12px/22px system-ui;text-align:center;box-shadow:0 2px 8px rgba(0,0,0,.5);cursor:pointer}
.fb-note{position:fixed;z-index:2147483001;width:240px;padding:8px;border-radius:12px;background:#1b1b22;color:#fff;box-shadow:0 8px 28px rgba(0,0,0,.5);font:13px system-ui}
.fb-note textarea{width:100%;box-sizing:border-box;height:70px;border-radius:8px;border:1px solid #444;background:#111;color:#fff;padding:6px;font:inherit}
.fb-note button{all:unset;cursor:pointer;padding:5px 10px;border-radius:8px;background:rgba(255,255,255,.15);margin:6px 6px 0 0}
.fb-view{position:fixed;inset:0;z-index:2147482980;pointer-events:none}
.fb-hl{position:fixed;z-index:2147482992;pointer-events:none;border:2px solid #4da3ff;background:rgba(77,163,255,.18);border-radius:4px;transition:all .06s}
.fb-toast{position:fixed;z-index:2147483002;left:50%;bottom:24px;transform:translateX(-50%);padding:8px 14px;border-radius:10px;background:#1b1b22;color:#fff;font:13px system-ui}`;

export function createFeedback(o: FeedbackOptions) {
  const key = o.storageKey ?? 'turbo.feedbackDraft';
  const page = o.page ?? (() => location.pathname + location.search);
  let session: Session = load();
  let bar: HTMLElement | null = null, overlay: HTMLCanvasElement | null = null, view: HTMLCanvasElement | null = null, mode: 'pen' | 'pin' | 'element' | null = null;
  let stopElement: (() => void) | null = null;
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

  /** The persistent layer: saved pen strokes and element outlines of this page. */
  function sizeView() { if (!view) return; view.width = innerWidth; view.height = innerHeight; paintView(); }
  function paintView() {
    if (!view) return;
    const ctx = view.getContext('2d')!; ctx.clearRect(0, 0, view.width, view.height);
    paintMarks(ctx);
  }
  function paintMarks(ctx: CanvasRenderingContext2D) {
    ctx.lineWidth = 3; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = '#e5484d';
    for (const m of session.marks) {
      if (m.page !== page()) continue;
      if (m.kind === 'pen' && m.points) { ctx.beginPath(); m.points.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.stroke(); }
      if (m.kind === 'element' && m.rect) { ctx.save(); ctx.lineWidth = 2; ctx.setLineDash([6, 4]); ctx.strokeRect(m.rect[0], m.rect[1], m.rect[2], m.rect[3]); ctx.restore(); }
    }
  }
  /** Everything that shows the marks: pins, strokes, outlines and the bar's count. */
  function redraw() { drawPins(); paintView(); renderBar(); }

  function drawPins() {
    pins.forEach((e) => e.remove()); pins.clear();
    let n = 0;
    for (const m of session.marks) {
      if (m.page !== page()) continue;
      n++;
      if (m.kind === 'pin' || m.kind === 'element') {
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
    ok.onclick = () => { m.note = ta.value; save(); box.remove(); redraw(); };
    del.onclick = () => { session.marks = session.marks.filter((x) => x !== m); save(); box.remove(); redraw(); };
    document.body.append(box); ta.focus();
  }

  function stopOverlay() { overlay?.remove(); overlay = null; stopElement?.(); stopElement = null; mode = null; renderBar(); }

  function startElement() {
    stopOverlay(); mode = 'element';
    const hl = el('div', 'fb-hl'); document.body.append(hl);
    let target: Element | null = null;
    const isOurs = (t: Element | null) => !t || !!t.closest('.fb-bar, .fb-note, .fb-pin, .fb-hl');
    const pick = (x: number, y: number) => { const t = document.elementFromPoint(x, y); return isOurs(t) ? null : t; };
    const move = (e: PointerEvent) => {
      target = pick(e.clientX, e.clientY);
      if (!target) { hl.style.display = 'none'; return; }
      const r = target.getBoundingClientRect(); hl.style.display = 'block';
      hl.style.left = `${r.left}px`; hl.style.top = `${r.top}px`; hl.style.width = `${r.width}px`; hl.style.height = `${r.height}px`;
    };
    const swallow = (e: Event) => { if (!isOurs(e.target as Element)) { e.preventDefault(); e.stopPropagation(); } };
    const click = (e: MouseEvent) => {
      if (isOurs(e.target as Element)) return;
      e.preventDefault(); e.stopPropagation();
      const t = pick(e.clientX, e.clientY) ?? target; if (!t) return;
      const r = t.getBoundingClientRect();
      const mark: Mark = { kind: 'element', page: page(), x: Math.max(11, r.left), y: Math.max(11, r.top), rect: [r.left, r.top, r.width, r.height], note: '', element: describe(t) };
      session.marks.push(mark); save(); stopOverlay(); redraw(); marked();
      const p = pins.get(mark); if (p) editNote(mark, p);
    };
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') stopOverlay(); };
    document.addEventListener('pointermove', move, true);
    for (const t of ['pointerdown', 'pointerup', 'mousedown', 'mouseup']) document.addEventListener(t, swallow, true);
    document.addEventListener('click', click, true); document.addEventListener('keydown', key, true);
    stopElement = () => {
      hl.remove(); document.removeEventListener('pointermove', move, true);
      for (const t of ['pointerdown', 'pointerup', 'mousedown', 'mouseup']) document.removeEventListener(t, swallow, true);
      document.removeEventListener('click', click, true); document.removeEventListener('keydown', key, true);
    };
    renderBar();
  }

  function startOverlay(m: 'pen' | 'pin') {
    stopOverlay(); mode = m;
    const c = el('canvas', 'fb-ov'); c.width = innerWidth; c.height = innerHeight; document.body.append(c); overlay = c;
    const ctx = c.getContext('2d')!; ctx.lineWidth = 3; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = '#e5484d';
    let cur: [number, number][] | null = null;
    c.onpointerdown = (e) => {
      if (m === 'pin') {
        c.style.pointerEvents = 'none';
        const under = document.elementFromPoint(e.clientX, e.clientY); c.style.pointerEvents = '';
        const mark: Mark = { kind: 'pin', page: page(), x: e.clientX, y: e.clientY, note: '', element: describe(under) };
        session.marks.push(mark); save(); stopOverlay(); redraw(); marked();
        const p = pins.get(mark); if (p) editNote(mark, p);
        return;
      }
      cur = [[e.clientX, e.clientY]]; c.setPointerCapture(e.pointerId); ctx.beginPath(); ctx.moveTo(e.clientX, e.clientY);
    };
    c.onpointermove = (e) => { if (!cur) return; cur.push([e.clientX, e.clientY]); ctx.lineTo(e.clientX, e.clientY); ctx.stroke(); };
    c.onpointerup = () => {
      // The stroke joins the saved marks and is drawn by the persistent layer; the input canvas is wiped so Undo/Discard show at once.
      if (cur && cur.length > 1) { session.marks.push({ kind: 'pen', page: page(), points: cur.filter((_, i) => i % 2 === 0 || i === cur!.length - 1) }); save(); ctx.clearRect(0, 0, c.width, c.height); redraw(); marked(); }
      cur = null;
    };
    renderBar();
  }

  /** Draws saved pen strokes of this page onto a canvas; used for the screenshot overlay. */
  function strokesCanvas(): HTMLCanvasElement {
    const c = el('canvas', ''); c.width = innerWidth; c.height = innerHeight; paintMarks(c.getContext('2d')!);
    return c;
  }

  /** Remembers how the app looked when a mark was made on this page, and refreshes its screenshot a moment later (once any note box has closed). */
  let shotTimer: ReturnType<typeof setTimeout> | undefined;
  function marked() {
    const root = document.documentElement.dataset;
    (session.context ??= {})[page()] = { ...Object.fromEntries(Object.entries({ look: root.ui, glass: root.glass, layout: root.layout, theme: root.theme }).filter(([, v]) => v) as [string, string][]), ...(o.context?.() ?? {}), window: `${innerWidth}x${innerHeight} @${devicePixelRatio}x` };
    save();
    const pg = page(); clearTimeout(shotTimer); shotTimer = setTimeout(() => void shootPage(pg), 450);
  }

  async function shootPage(pg: string = page()) {
    if (!o.capture || pg !== page() || !session.marks.some((m) => m.page === pg)) return;
    try {
      const base = await o.capture(document.body);
      const img = new Image(); await new Promise<void>((res, rej) => { img.onload = () => res(); img.onerror = () => rej(new Error('image')); img.src = base; });
      const c = el('canvas', ''); c.width = img.naturalWidth || innerWidth; c.height = img.naturalHeight || innerHeight; const ctx = c.getContext('2d')!;
      ctx.drawImage(img, 0, 0, c.width, c.height);
      const k = c.width / innerWidth; ctx.scale(k, k);
      ctx.drawImage(strokesCanvas(), 0, 0);
      let n = 0;
      for (const m of session.marks) if (m.page === page()) { n++; if (m.kind === 'pen') continue; ctx.fillStyle = '#e5484d'; ctx.beginPath(); ctx.arc(m.x!, m.y!, 11, 0, 7); ctx.fill(); ctx.fillStyle = '#fff'; ctx.font = 'bold 12px system-ui'; ctx.textAlign = 'center'; ctx.fillText(String(n), m.x!, m.y! + 4); }
      const png = c.toDataURL('image/png');
      session.pages = session.pages.filter((p) => p.page !== pg); session.pages.push({ page: pg, png }); save();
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
        if (!res.ok) {
          if (res.status === 404 || res.status === 403 || res.status === 401) throw new Error(`GitHub says ${res.status}. For a private repository that means the token cannot write to ${r.owner}/${r.repo}: make the token fine-grained, give it that repository with Contents: Read and write (or a classic token with the repo scope), and check the repository name in Settings.`);
          throw new Error(`${res.status} ${(await res.text()).slice(0, 120)}`);
        }
      }
      session = emptySession(o.app); save(); redraw(); toast('Feedback sent.');
    } catch (e) { toast(`Not sent (the draft is kept): ${(e as Error).message}`); }
  }

  /** Moves the bar to a left/top position kept inside the window. */
  function place(x: number, y: number) {
    if (!bar) return;
    const nx = Math.max(0, Math.min(innerWidth - bar.offsetWidth, x)), ny = Math.max(0, Math.min(innerHeight - bar.offsetHeight, y));
    Object.assign(bar.style, { left: `${nx}px`, top: `${ny}px`, right: 'auto', bottom: 'auto' });
  }
  function restoreBarPlace() {
    try { const v = JSON.parse(localStorage.getItem('feedback.bar') || 'null'); if (v && typeof v.x === 'number' && typeof v.y === 'number') place(v.x, v.y); } catch { /* default place */ }
  }

  function renderBar() {
    if (!bar) return;
    bar.textContent = '';
    const grip = el('span', 'fb-grip', '⠿'); grip.title = 'Drag to move the toolbar'; bar.append(grip);
    const b = (label: string, on: boolean, fn: () => void) => { const x = el('button', '', label); x.dataset.on = String(on); x.onclick = fn; bar!.append(x); };
    b('Draw', mode === 'pen', () => (mode === 'pen' ? stopOverlay() : startOverlay('pen')));
    b('Note', mode === 'pin', () => (mode === 'pin' ? stopOverlay() : startOverlay('pin')));
    b('Select', mode === 'element', () => (mode === 'element' ? stopOverlay() : startElement()));
    b('Undo', false, () => { const i = session.marks.map((m) => m.page).lastIndexOf(page()); if (i < 0) return; session.marks.splice(i, 1); save(); redraw(); });
    bar.append(el('span', 'fb-count', `${count()} mark${count() === 1 ? '' : 's'}`));
    b('Send', false, () => void send());
    b('Discard', false, () => { if (!count() && !session.general?.trim() && o.onClose) { stopOverlay(); o.onClose(); return; } if (!count() || confirm('Throw away this feedback draft?')) { stopOverlay(); session = emptySession(o.app); save(); redraw(); } });
  }

  // pressing the toolbar must not count as a press outside the page's own menus and popovers (they listen on the window and would close before you can pick them): by then the toolbar's own handlers have run, so the press stops at the document
  document.addEventListener('mousedown', (e) => { if ((e.target as Element | null)?.closest?.('.fb-bar, .fb-note, .fb-pin')) e.stopPropagation(); });

  function refresh() {
    const on = o.settings().enabled;
    if (on && !bar) {
      const st = el('style', ''); st.id = 'fb-style'; st.textContent = css; document.head.append(st);
      bar = el('div', 'fb-bar'); document.body.append(bar); restoreBarPlace();
      // the grip is redrawn with the buttons, so the drag lives on the bar itself
      bar.onpointerdown = (e) => {
        if (!(e.target as Element).closest(".fb-grip")) return; e.preventDefault();
        const r = bar!.getBoundingClientRect(); const dx = e.clientX - r.left, dy = e.clientY - r.top; bar!.setPointerCapture(e.pointerId);
        bar!.onpointermove = (m) => place(m.clientX - dx, m.clientY - dy);
        bar!.onpointerup = () => { bar!.onpointermove = null; bar!.onpointerup = null; try { localStorage.setItem('feedback.bar', JSON.stringify({ x: bar!.offsetLeft, y: bar!.offsetTop })); } catch { /* not saved */ } };
      };
      view = el('canvas', 'fb-view'); document.body.append(view); sizeView(); drawPins();
    }
    if (!on && bar) { stopOverlay(); bar.remove(); bar = null; view?.remove(); view = null; pins.forEach((e) => e.remove()); pins.clear(); document.getElementById('fb-style')?.remove(); }
    renderBar();
  }
  const onNav = () => { if (bar) { drawPins(); paintView(); } };
  if (typeof window !== 'undefined') { window.addEventListener('popstate', onNav); window.addEventListener('resize', () => { sizeView(); if (bar && bar.style.left) place(bar.offsetLeft, bar.offsetTop); }); window.addEventListener('hashchange', onNav); }
  return { refresh, send, session: () => session, pageChanged: onNav };
}
