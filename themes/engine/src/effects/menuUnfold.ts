/**
 * Liquid Glass "Real": a menu does not just pop in, it unfolds out of the thing that opened it, as the liquid-glass kit's dropdown does (the button's own glass
 * becomes the menu, the items arrive one after another). The menu is already placed with a transform origin on the trigger (or the pointer); here that point
 * becomes a small pill and CSS (`lg-unfold` in themes/liquid) grows a clip-path from it to the whole menu. Only the opening is drawn: the app removes a closed menu at once.
 */
let watcher: MutationObserver | null = null;

function unfold(menu: HTMLElement) {
  if (menu.hasAttribute('data-unfold')) return;
  const W = menu.offsetWidth, H = menu.offsetHeight;
  if (!W || !H) return;
  // like the kit's dropdown, the surface swells out of the whole control (its own width and height, lying where the control is), not out of a point
  const trig = document.querySelector<HTMLElement>('[data-open], [aria-expanded="true"]');
  const M = menu.getBoundingClientRect();
  if (trig && !trig.contains(menu) && !menu.contains(trig) && M.width > 0) {
    const T = trig.getBoundingClientRect();
    const sx = W / M.width, sy = H / M.height; // the entrance may already scale the box
    const w = Math.min(W, Math.max(40, T.width * sx)), h = Math.min(H, Math.max(32, T.height * sy));
    const cx = (T.left + T.width / 2 - M.left) * sx;
    const l = Math.min(W - w, Math.max(0, cx - w / 2));
    const t = (T.top - M.top) * sy; // negative when the control is above the menu: the surface starts outside and slides in
    menu.style.setProperty('--uf', `inset(${t}px ${W - w - l}px ${H - h - t}px ${l}px round ${Math.min(h, 40) / 2}px)`);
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

export function syncMenuUnfold(enabled: boolean) {
  if (typeof document === 'undefined') return;
  if (enabled && !watcher) {
    watcher = new MutationObserver((list) => {
      for (const r of list) r.addedNodes.forEach((n) => {
        if (!(n instanceof HTMLElement)) return;
        const menus = n.matches('.bt-menu') ? [n] : [...n.querySelectorAll<HTMLElement>('.bt-menu')];
        menus.forEach((x) => { if (x.closest('[data-ui="liquid"]') || document.documentElement.dataset.ui === 'liquid') unfold(x); });
      });
    });
    watcher.observe(document.body, { childList: true, subtree: true });
  } else if (!enabled && watcher) { watcher.disconnect(); watcher = null; }
}
