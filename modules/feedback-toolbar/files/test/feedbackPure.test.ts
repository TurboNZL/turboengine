import { describe, expect, it } from 'vitest';
import { emptySession, folderName, notesMarkdown, parseRepo, slug, uploadPlan } from '../src/feedbackPure.ts';

describe('feedback session', () => {
  it('names the folder by local date and time', () => expect(folderName(new Date(2026, 11, 8, 9, 5))).toBe('2026-12-08-0905'));
  it('makes safe slugs', () => { expect(slug('/albums/Abc 1')).toBe('albums-abc-1'); expect(slug('/')).toBe('home'); });
  it('writes notes per page and plans the upload', () => {
    const s = emptySession('TurboMusic');
    s.marks.push({ kind: 'pin', page: '/albums', note: 'Cover is cut off', element: 'img.cover' }, { kind: 'pen', page: '/albums', points: [[1, 2]] });
    s.pages.push({ page: '/albums', png: 'data:image/png;base64,AAAA' });
    expect(notesMarkdown(s)).toContain('1. Cover is cut off (on img.cover)');
    const files = uploadPlan(s, new Date(2026, 11, 8, 9, 5));
    expect(files.map((f) => f.path)).toEqual(['turbomusic/2026-12-08-0905/notes.md', 'turbomusic/2026-12-08-0905/annotations.json', 'turbomusic/2026-12-08-0905/albums.png']);
    expect(files[2]).toMatchObject({ base64: true, content: 'AAAA' });
  });
  it('reads owner/repo or a github url', () => { expect(parseRepo('https://github.com/TurboNZL/turbofeedback.git')).toEqual({ owner: 'TurboNZL', repo: 'turbofeedback' }); expect(parseRepo('nope')).toBeNull(); });
});
