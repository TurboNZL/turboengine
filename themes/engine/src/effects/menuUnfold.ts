/**
 * Liquid Glass "Real": a menu does not just pop in, it unfolds out of the thing that opened it, as the liquid-glass kit's dropdown does (the button's own glass
 * becomes the menu, the items arrive one after another). The menu is already placed with a transform origin on the trigger (or the pointer); here that point
 * becomes a small pill and CSS (`lg-unfold` in themes/liquid) grows a clip-path from it to the whole menu. Only the opening is drawn: the app removes a closed menu at once.
 */
import { attachGlassPopup, kitPopupOn, triggerOf } from './glassPopup.ts';

let watcher: MutationObserver | null = null;

function unfold(menu: HTMLElement) {
  if (menu.hasAttribute('data-unfold') || menu.hasAttribute('data-glass-popup')) return;
  if (kitPopupOn()) { const t = triggerOf(menu); if (t && attachGlassPopup(menu, t)) return; } // the kit's own popup, when asked for and possible
  const W = menu.offsetWidth, H = menu.offsetHeight;
  if (!W || !H) return;
  // like the kit's dropdown, the surface swells out of the whole control (its own width and height, lying where the control is), not out of a point
  const trig = document.querySelector<HTMLElement>('[data-open]:not([data-glass-popup]), [aria-haspopup][aria-expanded="true"]');
  const M = menu.getBoundingClientRect();
  if (trig && !trig.contains(menu) && !menu.contains(trig) && M.width > 0) {
    const T = trig.getBoundingClientRect();
    const sx = W / M.width, sy = H / M.height; // the entrance may already scale the box
    // the kit's "grow": the control's own outline (box and corner radius) is where the glass starts, so the menu IS the button getting bigger
    const w = Math.min(W, Math.max(40, T.width * sx)), h = Math.min(H, Math.max(32, T.height * sy));
    const l = Math.min(W - w, Math.max(0, (T.left - M.left) * sx));
    const tTop = (T.top - M.top) * sy; // negative when the control is above the menu
    const r = Math.min(parseFloat(getComputedStyle(trig).borderTopLeftRadius) || h / 2, h / 2, 40);
    const st = menu.style;
    // The glass can only be cut out of the menu's own box, so when the control lies outside it the starting shape sits at the menu's near corner and the whole menu is
    // slid (--uy0) until that corner lies exactly over the control; it settles into place with the edges.
    const up = tTop > H - h; // the control is below the menu: its bottom edge is where the glass starts
    let ut0 = 0, ub0 = 0, uy0 = 0;
    if (tTop < 0) { ut0 = 0; ub0 = H - h; uy0 = tTop; }
    else if (up) { ut0 = H - h; ub0 = 0; uy0 = (T.bottom - M.bottom) * sy; }
    else { ut0 = tTop; ub0 = H - h - tTop; }
    st.setProperty('--ut0', `${ut0}px`); st.setProperty('--ur0', `${W - w - l}px`); st.setProperty('--ub0', `${ub0}px`); st.setProperty('--ul0', `${l}px`);
    st.setProperty('--urd0', `${r}px`); st.setProperty('--uy0', `${uy0}px`);
    if (up) menu.setAttribute('data-up', ''); // the top edge leads
    const t = ut0;
    st.setProperty('--uf', `inset(${t}px ${W - w - l}px ${H - h - t}px ${l}px round ${r}px)`); // kept for the fold-back and the old keyframes
    if (document.documentElement.dataset.neck !== 'on' && (trig.hasAttribute('aria-haspopup') || trig.hasAttribute('data-open')) && !trig.closest('.bt-triplay, .bt-btngroup')) trig.setAttribute('data-held', ''); // only the menu is seen: its button is hidden while it is out, as in the kit
  } else {
    const m = getComputedStyle(menu).transformOrigin.match(/-?[\d.]+/g);
    if (!m || m.length < 2) return;
    const ox = Math.min(W, Math.max(0, parseFloat(m[0]))), oy = Math.min(H, Math.max(0, parseFloat(m[1])));
    const w = Math.min(64, W), h = Math.min(40, H);
    const l = Math.min(W - w, Math.max(0, ox - w / 2)), t = Math.min(H - h, Math.max(0, oy - h / 2));
    menu.style.setProperty('--uf', `inset(${t}px ${W - w - l}px ${H - h - t}px ${l}px round ${Math.min(h, 40) / 2}px)`);
    menu.setAttribute('data-unfold', 'melt'); return; // a menu at the pointer has no control to grow out of: it swells out of the point like a drop
  }
  menu.setAttribute('data-unfold', '');
}

const menusIn = (n: Node): HTMLElement[] => (n instanceof HTMLElement ? (n.matches('.bt-menu') ? [n] : [...n.querySelectorAll<HTMLElement>('.bt-menu')]) : []);

/** A hidden trigger comes back once no menu is left in the page (the app removes a closed menu after its fold-back). */
function releaseTriggers() {
  if (document.querySelector('.bt-menu')) return;
  document.querySelectorAll('[data-held]').forEach((e) => e.removeAttribute('data-held'));
}

export function syncMenuUnfold(enabled: boolean) {
  if (typeof document === 'undefined') return;
  if (enabled && !watcher) {
    watcher = new MutationObserver((list) => {
      for (const r of list) {
        r.addedNodes.forEach((n) => menusIn(n).forEach((x) => { if (x.closest('[data-ui="liquid"]') || document.documentElement.dataset.ui === 'liquid') unfold(x); }));
        if (r.removedNodes.length) releaseTriggers();
      }
    });
    watcher.observe(document.body, { childList: true, subtree: true });
  } else if (!enabled && watcher) { watcher.disconnect(); watcher = null; releaseTriggers(); }
}
