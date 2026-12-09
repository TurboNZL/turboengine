/** Pure parts of the feedback toolbar: session shape, folder names, the notes file, the GitHub upload plan. No DOM. */
export interface Mark { kind: 'pen' | 'pin' | 'element'; page: string; points?: [number, number][]; x?: number; y?: number; rect?: [number, number, number, number]; note?: string; element?: string }
export interface PageShot { page: string; png: string }
export interface Session { app: string; startedAt: string; marks: Mark[]; pages: PageShot[]; general: string; /** What the app looked like (look, colours, size...), per page the marks were made on. */ context?: Record<string, Record<string, string>> }

export const emptySession = (app: string, now = new Date()): Session => ({ app, startedAt: now.toISOString(), marks: [], pages: [], general: '' });

const p2 = (n: number) => String(n).padStart(2, '0');
/** `2026-12-08-0930`, in the device's local time. */
export const folderName = (d: Date) => `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}-${p2(d.getHours())}${p2(d.getMinutes())}`;

/** A file name that is safe in a repo path. */
export const slug = (s: string) => (s.replace(/^\/+|\/+$/g, '').replace(/[^a-zA-Z0-9]+/g, '-').replace(/^-+|-+$/g, '').toLowerCase() || 'home').slice(0, 60);

export const notesMarkdown = (s: Session): string => {
  const out = [`# Feedback for ${s.app}`, '', `Started ${s.startedAt}`, ''];
  if (s.general.trim()) out.push(s.general.trim(), '');
  const fmt = (c?: Record<string, string>) => (c ? Object.entries(c).filter(([, v]) => v !== '').map(([k, v]) => `${k}: ${v}`).join(' · ') : '');
  const pages = [...new Set(s.marks.map((m) => m.page))];
  for (const page of pages) {
    out.push(`## ${page}`, '');
    const ctx = fmt(s.context?.[page]); if (ctx) out.push(`_${ctx}_`, '');
    const shot = s.pages.find((p) => p.page === page);
    if (shot) out.push(`![${page}](${slug(page)}.png)`, '');
    s.marks.filter((m) => m.page === page).forEach((m, i) => {
      if (m.kind === 'pin' || m.kind === 'element') out.push(`${i + 1}. ${m.note?.trim() || (m.kind === 'element' ? '(element, no text)' : '(pin, no text)')}${m.element ? ` (on ${m.element})` : ''}`);
      else out.push(`${i + 1}. Drawn mark`);
    });
    out.push('');
  }
  return out.join('\n');
};

export interface UploadFile { path: string; content: string; base64: boolean }

/** Every file of a session as a repo path + content. Screenshots are already base64 (no data-URL prefix is kept). */
export function uploadPlan(s: Session, when: Date): UploadFile[] {
  const dir = `${slug(s.app)}/${folderName(when)}`;
  const files: UploadFile[] = [
    { path: `${dir}/notes.md`, content: notesMarkdown(s), base64: false },
    { path: `${dir}/annotations.json`, content: JSON.stringify({ app: s.app, startedAt: s.startedAt, general: s.general, context: s.context, marks: s.marks }, null, 2), base64: false },
  ];
  for (const p of s.pages) files.push({ path: `${dir}/${slug(p.page)}.png`, content: p.png.replace(/^data:image\/png;base64,/, ''), base64: true });
  return files;
}

/** utf-8 text to base64 for the GitHub contents API. */
export const toBase64 = (text: string): string => {
  const bytes = new TextEncoder().encode(text); let bin = '';
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin);
};

export const parseRepo = (v: string): { owner: string; repo: string } | null => {
  const m = /^\s*([\w.-]+)\/([\w.-]+)\s*$/.exec(v.replace(/^https?:\/\/github\.com\//, '').replace(/\.git$/, ''));
  return m ? { owner: m[1], repo: m[2] } : null;
};
