/**
 * The restricted CSS an imported theme pack may use. Packs from a trusted owner skip this (they only have to be well formed);
 * everyone else's CSS may only restyle its own looks and may not do the things that can mislead or break the page:
 * no @import / @font-face, no outside URLs, no `content`, no fixed or sticky positioning, no tall z-index, no pointer-events,
 * no backslash escapes (they hide the words this check looks for), no HTML. Hand-written (no PostCSS) so it is small enough to ship.
 */
export const MAX_PACK_CSS = 600_000;

interface Node { head: string; body: string; block: boolean }

/** Splits CSS into top-level statements: `head { body }` or `head;`. Strings and parentheses are respected. Returns null when the braces do not balance. */
function split(css: string): Node[] | null {
  const out: Node[] = [];
  let i = 0;
  const n = css.length;
  while (i < n) {
    let head = '', depthP = 0, q = '';
    for (; i < n; i++) {
      const c = css[i];
      if (q) { head += c; if (c === q) q = ''; continue; }
      if (c === '"' || c === "'") { q = c; head += c; continue; }
      if (c === '(') depthP++; else if (c === ')') depthP--;
      if (depthP === 0 && (c === '{' || c === ';')) break;
      head += c;
    }
    if (i >= n) return head.trim() ? null : out;
    if (css[i] === ';') { i++; if (head.trim()) out.push({ head: head.trim(), body: '', block: false }); continue; }
    // a block: find its matching brace
    let depth = 1, body = '';
    q = ''; i++;
    for (; i < n; i++) {
      const c = css[i];
      if (q) { body += c; if (c === q) q = ''; continue; }
      if (c === '"' || c === "'") { q = c; body += c; continue; }
      if (c === '{') depth++;
      if (c === '}') { depth--; if (depth === 0) break; }
      body += c;
    }
    if (depth !== 0) return null;
    i++;
    out.push({ head: head.trim(), body, block: true });
  }
  return out;
}

const topLevelCommas = (s: string): string[] => {
  const parts: string[] = []; let d = 0, cur = '';
  for (const c of s) { if (c === '(' || c === '[') d++; else if (c === ')' || c === ']') d--; if (c === ',' && d === 0) { parts.push(cur.trim()); cur = ''; } else cur += c; }
  parts.push(cur.trim());
  return parts.filter(Boolean);
};

const IMAGE_DATA = /^data:image\/(png|jpe?g|webp|gif|svg\+xml)[;,]/i;

function checkDecl(prop: string, value: string, where: string, bad: string[]) {
  const p = prop.toLowerCase().trim(), v = value.trim();
  if (['content', 'behavior', '-moz-binding'].includes(p)) bad.push(`${where}: "${p}" is not allowed in an imported pack`);
  if (p === 'pointer-events') bad.push(`${where}: "pointer-events" is not allowed in an imported pack`);
  if (p === 'position' && /\b(fixed|sticky)\b/i.test(v)) bad.push(`${where}: position: ${v} is not allowed in an imported pack`);
  if (p === 'z-index') { const z = Number(v); if (!Number.isInteger(z) || z > 100 || z < -1) bad.push(`${where}: z-index ${v} is out of range (-1 to 100)`); }
  if (/expression\s*\(|javascript:|vbscript:/i.test(v)) bad.push(`${where}: script in a value`);
  for (const m of v.matchAll(/url\(\s*(["']?)(.*?)\1\s*\)/gi)) if (!IMAGE_DATA.test(m[2].trim())) bad.push(`${where}: url() may only hold an embedded image (data:image/...), not "${m[2].slice(0, 40)}"`);
  if (/image-set\(|-webkit-image-set\(/i.test(v) && /url\(\s*["']?(?!data:image)/i.test(v)) bad.push(`${where}: image-set() with an outside address`);
}

function checkBody(body: string, where: string, bad: string[]) {
  // declarations, possibly with nested blocks (CSS nesting is not allowed in a pack: it hides selectors)
  if (/[{}]/.test(body.replace(/"[^"]*"|'[^']*'/g, ''))) { bad.push(`${where}: nested rules are not allowed in an imported pack`); return; }
  let d = 0, cur = '';
  const decls: string[] = [];
  for (const c of body) { if (c === '(') d++; else if (c === ')') d--; if (c === ';' && d === 0) { decls.push(cur); cur = ''; } else cur += c; }
  decls.push(cur);
  for (const raw of decls) {
    const t = raw.trim(); if (!t) continue;
    const k = t.indexOf(':'); if (k < 1) { bad.push(`${where}: "${t.slice(0, 40)}" is not a declaration`); continue; }
    checkDecl(t.slice(0, k), t.slice(k + 1), where, bad);
  }
}

/**
 * Checks a pack's CSS. `uiIds` and `themeIds` are the ids the pack itself defines: every selector must start with one of their scopes.
 * Returns the problems (empty = fine).
 */
export function checkPackCss(css: string, uiIds: string[], themeIds: string[], trusted: boolean): string[] {
  const bad: string[] = [];
  if (css.length > MAX_PACK_CSS) return [`the CSS is larger than ${MAX_PACK_CSS / 1000} KB`];
  if (/<\/?[a-z!]/i.test(css)) return ['the CSS contains HTML'];
  const plain = css.replace(/\/\*[\s\S]*?\*\//g, '');
  if (trusted) return split(plain) ? [] : ['the CSS is not balanced'];
  if (/\\/.test(plain.replace(/"[^"]*"|'[^']*'/g, ''))) return ['backslash escapes are not allowed in an imported pack'];
  const scopes = [
    ...uiIds.flatMap((id) => [`[data-ui="${id}"]`, `[data-ui='${id}']`, `[data-ui=${id}]`]),
    ...themeIds.flatMap((id) => [`[data-theme="${id}"]`, `[data-theme='${id}']`, `[data-theme=${id}]`]),
  ];
  const prefixes = scopes.flatMap((s) => [s, `:is(html, div)${s}`, `:is(html,div)${s}`, `html${s}`, `:root${s}`]);
  const names = [...uiIds, ...themeIds];
  const walk = (nodes: Node[], inKeyframes: boolean, depth: number) => {
    for (const nd of nodes) {
      if (nd.head.startsWith('@')) {
        const name = /^@([-\w]+)/.exec(nd.head)?.[1]?.toLowerCase() ?? '';
        if (!nd.block) { bad.push(`@${name} is not allowed in an imported pack`); continue; }
        if (['media', 'supports'].includes(name)) { if (depth > 1) bad.push(`@${name} nested too deep`); const inner = split(nd.body); if (!inner) bad.push('unbalanced braces'); else walk(inner, false, depth + 1); continue; }
        if (name === 'keyframes' || name === '-webkit-keyframes') {
          const kf = nd.head.replace(/^@[-\w]+\s*/, '').replace(/["']/g, '');
          if (!names.some((id) => kf.startsWith(`${id}-`))) bad.push(`@keyframes ${kf}: the name has to start with one of the pack's ids and a dash (e.g. "${names[0] ?? 'id'}-fade")`);
          const frames = split(nd.body); if (!frames) bad.push('unbalanced braces'); else for (const f of frames) checkBody(f.body, `@keyframes ${kf}`, bad);
          continue;
        }
        bad.push(`@${name} is not allowed in an imported pack`);
        continue;
      }
      if (inKeyframes) continue;
      if (!nd.block) { bad.push(`"${nd.head.slice(0, 40)}" is not a rule`); continue; }
      for (const sel of topLevelCommas(nd.head)) if (!prefixes.some((p) => sel.startsWith(p))) bad.push(`"${sel.slice(0, 60)}" is not scoped to this pack's own looks`);
      checkBody(nd.body, nd.head.slice(0, 50), bad);
    }
  };
  const top = split(plain);
  if (!top) return ['the CSS is not balanced'];
  walk(top, false, 0);
  return [...new Set(bad)].slice(0, 12);
}
