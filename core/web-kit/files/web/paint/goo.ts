// The menu of Liquid Glass: what opened it is the menu while it is open. Its glass grows and flows into the menu's shape, leaves nothing behind, and goes back the
// same way. The twin of the Compose kit's Goo.kt; values and geometry from liquidglass.onemorethink.dev (MIT, by bilalgursen: see LICENSE-liquid-glass).
import { still } from './dom.ts';

export interface Box { x: number; y: number; w: number; h: number }
const mix = (a: number, b: number, t: number) => a + (b - a) * t, held = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const smooth = (a: number, b: number, v: number) => { const t = held((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const OPENS = 15, CLOSES = 32, ROWS_AT = 0.5, ROW_GAP = 0.03, ROW_FADE = 0.2, ROOM = 60;

/** A spring that does not swing past its end. */
class Pull { x = 0; v = 0; step(to: number, speed: number, dt: number): void { const d = this.x - to, b = this.v + speed * d, e = Math.exp(-speed * dt); this.x = to + (d + b * dt) * e; this.v = (this.v - speed * b * dt) * e; } }
/** A rounded box by its middle and half its size. */
class Blob { cx = 0; cy = 0; hx = 0; hy = 0; r = 0; far(x: number, y: number): number { const qx = Math.abs(x - this.cx) - this.hx + this.r, qy = Math.abs(y - this.cy) - this.hy + this.r; return Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - this.r; } }

/** `from`: what was pressed, `panel`: where the menu ends up. `whole`: what was pressed is glass of its own, and that glass becomes the menu; else a drop swells there first. The whole picture follows from one number, how far open it is, so closing is the same way back and can begin at any moment. */
export class Goo {
  private open = new Pull(); private tail = new Blob(); private menu = new Blob(); private soft = 0; private neckAt = 0; private neckWide = 1; private rows = 0; private out = 1; private run = 0;
  path = '';
  readonly from: Box; panel: Box; private corner: number; private whole: boolean; private each: (g: Goo) => void;
  constructor(from: Box, panel: Box, corner: number, whole: boolean, each: (g: Goo) => void) { this.from = from; this.panel = panel; this.corner = corner; this.whole = whole; this.each = each; }
  /** How far row `i` has come in. */
  row(i: number): number { return held((this.rows - i * ROW_GAP) / ROW_FADE, 0, 1) * this.out; }
  /** How much is left of what lay on the button, and how far it has moved along. */
  face(): number { return 1 - smooth(0.12, 0.55, this.open.x); }
  along(): [number, number] { return [this.tail.cx - (this.from.x + this.from.w / 2), this.tail.cy - (this.from.y + this.from.h / 2)]; }
  /** 1 while it is on its way and as clear as the button it came from, 0 when it rests as a menu. */
  loose(): number { return 1 - smooth(0.45, 0.98, this.open.x); }
  /** Where the menu's corner is on its way to its place: the rows ride along with the glass. */
  ride(): [number, number] { return [this.menu.cx - this.menu.hx - this.panel.x, this.menu.cy - this.menu.hy - this.panel.y]; }
  get resting(): boolean { return this.open.x === 1; }
  /** Everything the glass can cover on its way. */
  room(): Box { const a = this.from, b = this.panel, x = Math.min(a.x, b.x) - ROOM, y = Math.min(a.y, b.y) - ROOM; return { x, y, w: Math.max(a.x + a.w, b.x + b.w) + ROOM - x, h: Math.max(a.y + a.h, b.y + b.h) + ROOM - y }; }
  private frames(each: (dt: number) => boolean): Promise<boolean> { const mine = ++this.run; let last = 0; return new Promise((done) => { const f = (now: number) => { if (mine !== this.run) return done(false); const dt = last ? Math.min((now - last) / 1000, 1 / 15) : 1 / 120; last = now; if (each(dt)) requestAnimationFrame(f); else done(true); }; requestAnimationFrame(f); }); }
  async grow(): Promise<void> {
    this.out = 1; this.rows = 0;
    if (still()) { this.rows = 100; this.open.x = 1; this.settle(); return; }
    if (await this.frames((dt) => { this.open.step(1, OPENS, dt); if (this.open.x > ROWS_AT) this.rows += dt * 1.2; this.shape(); return this.rows < 1.2 || this.open.x < 0.9995; })) this.settle();
  }
  /** The menu's place changed under it. */
  settle(): void { if (this.open.x > 0.9) { this.open.x = 1; this.open.v = 0; this.shape(); } }
  /** Answers false when it was opened again on the way. */
  async shrink(): Promise<boolean> { return still() || (await this.frames((dt) => { this.out = Math.max(0, this.out - dt / 0.09); this.open.step(0, CLOSES, dt); this.shape(); return this.open.x > 0.004; })); }

  private shape(): void {
    const t = held(this.open.x, 0, 1), { from: f, panel: p, tail, menu, corner } = this, fcx = f.x + f.w / 2, fcy = f.y + f.h / 2, up = p.y + p.h / 2 < fcy, way = up ? -1 : 1, there = this.whole ? 1 : smooth(0, 0.08, t), fx = (f.w / 2) * there, fy = (f.h / 2) * there;
    // the button's own glass: its far side runs ahead, its near side lets go of the button's place a moment later
    const far = mix(fcy + way * fy, up ? p.y : p.y + p.h, t), near = mix(fcy - way * fy, up ? p.y + p.h : p.y, smooth(0.04, 0.62, t));
    menu.cx = mix(fcx, p.x + p.w / 2, t); menu.cy = (near + far) / 2; menu.hx = mix(fx, p.w / 2, t); menu.hy = Math.abs(far - near) / 2;
    const swell = smooth(0, 0.3, t) * (1 - smooth(0.6, 1, t)); // plump on the way
    menu.r = Math.min(mix(Math.min(fx, fy), corner, smooth(0, 0.5, t)) + corner * 0.8 * swell, menu.hx, menu.hy);
    // what trails behind narrows to a drop and is drawn in
    const gone = smooth(0.1, 0.78, t), drawn = smooth(0.16, 0.86, t), left = mix(1, 0.6, gone) * (1 - smooth(0.8, 0.97, t));
    tail.hy = fy * left; tail.hx = Math.min(fx, mix(fx, fy * 1.5, smooth(0.04, 0.5, t))) * left; tail.r = Math.min(tail.hx, tail.hy);
    tail.cx = mix(fcx, held(fcx, p.x + corner, Math.max(p.x + corner, p.x + p.w - corner)), drawn); tail.cy = mix(fcy, (up ? p.y + p.h : p.y) + way * (fy + 4), drawn);
    this.soft = 56 * smooth(0.02, 0.25, t) * (1 - smooth(0.62, 0.9, t)); this.neckAt = tail.cx; this.neckWide = Math.max(tail.hx * 3, 40);
    this.path = this.outline(); this.each(this);
  }
  /** How far a point lies outside the glass; less than nothing is inside. */
  far(x: number, y: number): number { const a = this.tail.far(x, y), b = this.menu.far(x, y); if (this.soft < 0.5) return b; const n = (x - this.neckAt) / this.neckWide, k = Math.max(this.soft * Math.exp(0.2 - Math.sqrt(n * n + 0.04)), 0.001), h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - (h * h * k) / 4; }

  /** Walks down the shape line by line: on each it is one stretch, whose two ends are looked for. */
  private outline(): string {
    const { tail, menu, soft } = this;
    if (soft < 0.5) { const b = menu; if (b.hx <= 0.5 || b.hy <= 0.5) return ''; const r = b.r, l = b.cx - b.hx, t = b.cy - b.hy, w = b.hx * 2 - 2 * r, h = b.hy * 2 - 2 * r; return `M${(l + r).toFixed(2)} ${t.toFixed(2)}h${w.toFixed(2)}a${r} ${r} 0 0 1 ${r} ${r}v${h.toFixed(2)}a${r} ${r} 0 0 1 ${-r} ${r}h${(-w).toFixed(2)}a${r} ${r} 0 0 1 ${-r} ${-r}v${(-h).toFixed(2)}a${r} ${r} 0 0 1 ${r} ${-r}z`; }
    const ys: number[] = []; for (const b of [tail, menu]) if (b.hy > 0.5) for (let i = 0; i <= 12; i++) { const s = b.r * (1 - Math.cos((i * Math.PI) / 24)) + 0.02; ys.push(b.cy - b.hy + s, b.cy + b.hy - s); }
    const from = Math.min(tail.cy - tail.hy, menu.cy - menu.hy) - soft / 2, to = Math.max(tail.cy + tail.hy, menu.cy + menu.hy) + soft / 2, step = Math.max((to - from) / 220, 2);
    for (let y = from; y < to; y += step) ys.push(y); ys.sort((a, b) => a - b);
    const lo = Math.min(tail.cx - tail.hx, menu.cx - menu.hx) - soft, hi = Math.max(tail.cx + tail.hx, menu.cx + menu.hx) + soft;
    let out = '', rights: string[] = [], lefts: string[] = []; const close = () => { if (rights.length > 1) out += `M${rights.join('L')}L${lefts.reverse().join('L')}z`; rights = []; lefts = []; };
    const edge = (inside: number, outside: number, y: number): number => { let a = inside, b = outside; for (let i = 0; i < 12; i++) { const m = (a + b) / 2; if (this.far(m, y) < 0) a = m; else b = m; } return (a + b) / 2; };
    for (const y of ys) { const spots = [tail.cx, menu.cx, held(tail.cx, menu.cx - menu.hx, menu.cx + menu.hx), (tail.cx + menu.cx) / 2], x = spots.reduce((a, b) => (this.far(a, y) <= this.far(b, y) ? a : b)); if (this.far(x, y) >= 0) { close(); continue; } rights.push(`${edge(x, hi, y).toFixed(2)} ${y.toFixed(2)}`); lefts.push(`${edge(x, lo, y).toFixed(2)} ${y.toFixed(2)}`); }
    close(); return out;
  }
}

/**
 * How the edge of the glass bends what lies behind it, as a small picture for the browser's displacement filter: red and green say how far each point looks to the side
 * and up or down. `cell`: px of the page for one of the picture's; what lies between is worked out by the browser.
 */
export function bend(far: (x: number, y: number) => number, room: Box, cell: number, rim: number, canvas: HTMLCanvasElement): string {
  const w = Math.max(2, Math.ceil(room.w / cell)), h = Math.max(2, Math.ceil(room.h / cell)); if (canvas.width !== w) canvas.width = w; if (canvas.height !== h) canvas.height = h;
  const pen = canvas.getContext('2d')!, img = pen.createImageData(w, h), d = img.data, cx = room.w / w, cy = room.h / h;
  for (let j = 0, i = 0; j < h; j++) for (let k = 0; k < w; k++, i += 4) {
    const x = room.x + (k + 0.5) * cx, y = room.y + (j + 0.5) * cy, s = far(x, y); d[i] = d[i + 1] = 128; d[i + 3] = 255; if (s > cell * 2 || s < -rim) continue;
    const q = 1 - Math.min(rim, Math.max(0, -s)) / rim, by = 1 - Math.sqrt(Math.max(0, 1 - q * q)), gx = far(x + 1, y) - far(x - 1, y), gy = far(x, y + 1) - far(x, y - 1), g = Math.hypot(gx, gy) || 1;
    d[i] = 128 - (gx / g) * by * 127; d[i + 1] = 128 - (gy / g) * by * 127;
  }
  pen.putImageData(img, 0, 0); return canvas.toDataURL();
}

const NS = 'http://www.w3.org/2000/svg'; let many = 0;
/** Only Chromium takes a drawing's filter for what lies behind an element. */
export const bends = (): boolean => typeof CSS !== 'undefined' && !!(navigator as unknown as { userAgentData?: { brands: { brand: string }[] } }).userAgentData?.brands.some((b) => b.brand === 'Chromium') && CSS.supports('backdrop-filter', 'url(#x) blur(1px)');

/** The filter that a changing piece of glass wears. A new picture is only worn once it is decoded, by the one of two filters that is not in use, so that the glass never shows without. */
export class Lens {
  private all: { id: string; image: SVGFEImageElement; at: SVGFilterElement }[]; private n = 0; private busy = false; private next: [string, Box] | null = null; private canvas = document.createElement('canvas');
  private root = document.createElementNS(NS, 'svg'); private wear: (filter: string) => void; private rim: number;
  constructor(rim: number, amount: number, wear: (filter: string) => void, calm: 'dark' | 'light' | null = null) {
    this.rim = rim; this.wear = wear; this.root.setAttribute('width', '0'); this.root.setAttribute('height', '0'); this.root.setAttribute('aria-hidden', 'true'); this.root.style.cssText = 'position:absolute;pointer-events:none';
    this.all = [0, 1].map(() => {
      const id = `pt-lens-${++many}`, f = document.createElementNS(NS, 'filter'), image = document.createElementNS(NS, 'feImage'), d = document.createElementNS(NS, 'feDisplacementMap');
      for (const [k, v] of Object.entries({ id, 'color-interpolation-filters': 'sRGB', filterUnits: 'userSpaceOnUse', primitiveUnits: 'userSpaceOnUse', x: 0, y: 0 })) f.setAttribute(k, String(v));
      for (const [k, v] of Object.entries({ x: 0, y: 0, preserveAspectRatio: 'none', result: 'm' })) image.setAttribute(k, String(v));
      for (const [k, v] of Object.entries({ in: 'SourceGraphic', in2: 'm', scale: amount * 2, xChannelSelector: 'R', yChannelSelector: 'G' })) d.setAttribute(k, String(v));
      f.append(image, d);
      if (calm) {
        // glass that is read holds back what is too bright behind it (too dark, in the light), as CALM does in Ground.kt
        const t = document.createElementNS(NS, 'feComponentTransfer'), dim = [0, .1, .2, .3, .325, .35, .375, .4, .425, .45, .475], table = (calm === 'dark' ? dim : dim.map((v) => 1 - v).reverse()).join(' ');
        for (const c of ['feFuncR', 'feFuncG', 'feFuncB']) { const n = document.createElementNS(NS, c); n.setAttribute('type', 'table'); n.setAttribute('tableValues', table); t.append(n); }
        f.append(t);
      }
      this.root.append(f); return { id, image, at: f };
    });
    document.body.append(this.root);
  }
  /** The glass as it is now. While a picture is being decoded only the newest that comes in waits. */
  cut(far: (x: number, y: number) => number, room: Box, cell: number): void { const url = bend(far, room, cell, this.rim, this.canvas); if (this.busy) this.next = [url, room]; else this.put(url, room); }
  private put(url: string, room: Box): void {
    this.busy = true; const f = this.all[(this.n = 1 - this.n)]!, probe = new Image(); probe.src = url;
    for (const e of [f.at, f.image]) { e.setAttribute('width', String(room.w)); e.setAttribute('height', String(room.h)); } f.image.setAttribute('href', url);
    void (probe.decode?.() ?? Promise.resolve()).catch(() => undefined).then(() => { this.wear(`url(#${f.id})`); this.busy = false; const n = this.next; this.next = null; if (n && this.root.isConnected) this.put(...n); });
  }
  gone(): void { this.root.remove(); this.next = null; }
}
