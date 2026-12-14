/** Small GitHub contents-API helpers shared by the plugin downloader and the feedback plugin. */

const base = (owner: string, repo: string, path: string) =>
  `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/contents/${path.split('/').filter(Boolean).map(encodeURIComponent).join('/')}`;

const headers = (token: string | undefined, accept: string): HeadersInit =>
  token ? { Authorization: `Bearer ${token}`, Accept: accept, 'X-GitHub-Api-Version': '2022-11-28' } : { Accept: accept, 'X-GitHub-Api-Version': '2022-11-28' };

export class GitHubError extends Error { constructor(public status: number, message: string) { super(message); } }

function explain(status: number, what: string, owner: string, repo: string): string {
  if (status === 404) return `${what} was not found in ${owner}/${repo}. Check the name, and for a private repository the token (it needs Contents: read on it).`;
  if (status === 401) return 'GitHub did not accept the token. Make a new one and paste it again.';
  if (status === 403) return `GitHub refused (403): the token cannot ${what.startsWith('Saving') ? 'write to' : 'read'} ${owner}/${repo}, or the hourly limit for requests without a token was reached.`;
  if (status === 409) return 'Someone changed this file on GitHub while you had it open.';
  return `GitHub said ${status}.`;
}

/** A file's text (and its sha, needed to save it back). */
export async function getText(owner: string, repo: string, path: string, token?: string, ref?: string): Promise<{ text: string; sha: string }> {
  const r = await fetch(`${base(owner, repo, path)}${ref ? `?ref=${encodeURIComponent(ref)}` : ''}`, { headers: headers(token, 'application/vnd.github+json'), cache: 'no-store' });
  if (!r.ok) throw new GitHubError(r.status, explain(r.status, path, owner, repo));
  const j = await r.json() as { content?: string; encoding?: string; sha: string; download_url?: string };
  if (j.encoding === 'base64' && typeof j.content === 'string') return { text: fromBase64(j.content), sha: j.sha };
  // over 1 MB the API leaves content out; read it raw
  const raw = await fetch(`${base(owner, repo, path)}${ref ? `?ref=${encodeURIComponent(ref)}` : ''}`, { headers: headers(token, 'application/vnd.github.raw'), cache: 'no-store' });
  if (!raw.ok) throw new GitHubError(raw.status, explain(raw.status, path, owner, repo));
  return { text: await raw.text(), sha: j.sha };
}

/** A binary file (a screenshot) as a blob. */
export async function getBlob(owner: string, repo: string, path: string, token?: string): Promise<Blob> {
  const r = await fetch(base(owner, repo, path), { headers: headers(token, 'application/vnd.github.raw'), cache: 'no-store' });
  if (!r.ok) throw new GitHubError(r.status, explain(r.status, path, owner, repo));
  return r.blob();
}

export interface DirEntry { name: string; path: string; type: 'file' | 'dir' | string }

export async function listDir(owner: string, repo: string, path: string, token?: string): Promise<DirEntry[]> {
  const r = await fetch(base(owner, repo, path), { headers: headers(token, 'application/vnd.github+json'), cache: 'no-store' });
  if (!r.ok) throw new GitHubError(r.status, explain(r.status, path || 'The folder', owner, repo));
  const j = await r.json();
  return Array.isArray(j) ? (j as DirEntry[]) : [];
}

/** Saves a text file. `sha` is the version you read; GitHub refuses (409) if the file changed since. */
export async function putText(owner: string, repo: string, path: string, text: string, sha: string | undefined, message: string, token: string): Promise<string> {
  const r = await fetch(base(owner, repo, path), {
    method: 'PUT', headers: { ...headers(token, 'application/vnd.github+json'), 'Content-Type': 'application/json' },
    body: JSON.stringify({ message, content: toBase64(text), ...(sha ? { sha } : {}) }),
  });
  if (!r.ok) throw new GitHubError(r.status, explain(r.status, `Saving ${path}`, owner, repo));
  const j = await r.json() as { content?: { sha?: string } };
  return j.content?.sha ?? '';
}

export function toBase64(text: string): string {
  const bytes = new TextEncoder().encode(text); let bin = '';
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin);
}
export function fromBase64(b64: string): string {
  const bin = atob(b64.replace(/\s+/g, ''));
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new TextDecoder().decode(bytes);
}
