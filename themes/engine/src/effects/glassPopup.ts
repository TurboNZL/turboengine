/**
 * The kit's popup (olt/popup: GlassPopup, "stretch" opening) attached to an ordinary menu and the button that opened it: the list swells out of the button on a neck
 * that thins and snaps, the rows arrive one after another, and closing plays it backwards. The kit's React wrapper (and UI SDK underneath it) only set a few
 * attributes and place three helper elements; this does the same for any page:
 *   - the trigger is found like menuUnfold finds it ([data-open] or an expanded [aria-haspopup] button);
 *   - the menu (`.bt-menu`) must hold a list element (`data-glass-list`, or role=menu/listbox) whose children are the rows ([role=menuitem], `data-glass-item`);
 *   - the menu gets `data-open` while it is open; the app marks it `data-leaving` to close it, and `glassdone` is fired on it when the glass is back in the button
 *     (the app removes the menu then). Without WebGL2, a list, or a trigger (a menu at the pointer) it returns false and the other unfold/neck effects take over.
 * See-through glass (TurboMusic's Add menu, 24 Dec 2026): a button painted in its own colour and marked `data-glass-fill data-glass-live data-glass-cover="0.3"` gets a
 * surface in that colour which lets the REAL page through (the kit's own draws a picture of the page, which goes stale while it scrolls). `.bt-kit-live` below it carries
 * the look's backdrop blur and rim light; the look must stop any endless animation on it once the menu closes (the kit waits for animations before the menu may go).
 * Switched on by `data-popup="kit"` on <html> (a device setting in the app while the port is compared with the plain CSS version).
 */
import { createMorph, CSS } from './olt/popup/popup.ts';
import { getGlassEngine } from './olt/popup/engine.ts';
import { injectGlassStyles } from './olt/popup/layer.ts';

const LIST = ':is([role=listbox],[role=menu],[data-glass-list])';
const ROWS = ':is([role=option],[role=menuitem],[data-glass-item])';
const canvasStyle = 'position:absolute;z-index:-1;max-width:none;pointer-events:none;width:0;height:0';

const live = new WeakMap<HTMLElement, () => void>();

function ensureStyles() {
  injectGlassStyles();
  if (typeof document === 'undefined' || document.getElementById('liquid-glass-popup-css')) return;
  const el = document.createElement('style'); el.id = 'liquid-glass-popup-css'; el.textContent = CSS; document.head.appendChild(el);
}

export const kitPopupOn = () => typeof document !== 'undefined' && document.documentElement.dataset.popup === 'kit';

/** The button a menu was opened from, if it was opened from one. */
export function triggerOf(menu: HTMLElement): HTMLElement | null {
  const t = document.querySelector<HTMLElement>('[data-open]:not([data-glass-popup]), [aria-haspopup][aria-expanded="true"]');
  return t && !t.contains(menu) && !menu.contains(t) ? t : null;
}

/** Attaches the popup to a menu that just opened. Returns false when it cannot (the caller then uses the CSS unfold). */
export function attachGlassPopup(menu: HTMLElement, trig: HTMLElement): boolean {
  if (live.has(menu)) return true;
  if (trig.dataset.glassHost !== undefined) return false; // another popup already holds this button (a flyout beside its parent menu)
  if (!menu.querySelector(LIST) || !getGlassEngine()) return false;
  ensureStyles();
  const popup = createMorph(false, 'stretch', 'top');
  const mk = (tag: string, css?: string) => { const e = document.createElement(tag); e.setAttribute('aria-hidden', 'true'); if (css) e.style.cssText = css; return e; };

  // the trigger: its own canvas first, marked as the anchor
  const tcanvas = mk('canvas', canvasStyle) as HTMLCanvasElement;
  trig.dataset.glassHost = '';
  trig.insertBefore(tcanvas, trig.firstChild);
  const unTrigger = popup.setTrigger(tcanvas);

  // the menu: canvas, hold, shadow first; rows numbered in their queue
  const pcanvas = mk('canvas', canvasStyle) as HTMLCanvasElement, hold = mk('span'), shadow = mk('span'), under = mk('span', 'position:absolute;inset:0;z-index:-2;visibility:hidden;pointer-events:none');
  under.className = 'bt-kit-live';
  hold.dataset.glassHold = ''; shadow.dataset.glassCardShadow = '';
  menu.dataset.glassPopup = ''; menu.dataset.glassSkip = '';
  menu.prepend(under); menu.prepend(shadow); menu.prepend(hold); menu.prepend(pcanvas);
  menu.querySelectorAll<HTMLElement>(ROWS).forEach((r, i) => r.style.setProperty('--glass-i', String(i)));
  const tr = trig.getBoundingClientRect(), mr = menu.getBoundingClientRect();
  menu.dataset.side = mr.top >= tr.top ? 'bottom' : 'top';
  const unPanel = popup.setPanel(pcanvas, hold, shadow, under);
  menu.dataset.open = '';

  let ended = false;
  const cleanup = () => {
    if (ended) return; ended = true;
    mo.disconnect(); gone.disconnect();
    unPanel(); unTrigger();
    tcanvas.remove(); pcanvas.remove(); hold.remove(); shadow.remove(); under.remove();
    delete trig.dataset.glassHost; delete trig.dataset.glassAnchor; delete trig.dataset.glassTempo;
    live.delete(menu);
  };
  // closing: the app marks the menu `data-leaving`; the kit's own state is data-ending-style, and the menu may go once its hold has finished
  const mo = new MutationObserver(() => {
    if (!menu.hasAttribute('data-leaving') || menu.hasAttribute('data-ending-style')) return;
    delete menu.dataset.open; menu.dataset.endingStyle = '';
    requestAnimationFrame(() => requestAnimationFrame(() => {
      const runs = hold.getAnimations();
      const done = () => { menu.dataset.glassDone = ''; menu.dispatchEvent(new Event('glassdone')); };
      if (!runs.length) { done(); return; }
      void Promise.all(runs.map((a) => a.finished.catch(() => undefined))).then(done);
    }));
  });
  mo.observe(menu, { attributes: true, attributeFilter: ['data-leaving'] });
  // the menu leaving the page ends everything
  const gone = new MutationObserver(() => { if (!menu.isConnected) cleanup(); });
  gone.observe(document.body, { childList: true, subtree: true });
  live.set(menu, cleanup);
  return true;
}
