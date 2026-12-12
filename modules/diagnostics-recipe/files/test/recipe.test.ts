// @vitest-environment happy-dom
import { describe, expect, it } from 'vitest';
import { recipeLines, runRecipe, safeValue, shapeOf, shapeText, validateRecipe } from '../src/recipe.ts';

const pages = ['home', 'watch'];
describe('diagnostics recipe', () => {
  it('validates and drops what it does not know', () => {
    const r = validateRecipe({ version: 2, probes: [{ id: 'a', measure: 'count', selector: 'p' }, { id: 'bad id', measure: 'count', selector: 'p' }, { id: 'b', measure: 'eval', selector: 'p' }, { id: 'c', measure: 'count' }, { id: 'd', measure: 'shape', pages: ['home', 'nope'] }] }, { pages });
    expect(r?.probes.map((p) => p.id)).toEqual(['a', 'd']);
    expect(r?.probes[1].pages).toEqual(['home']);
    expect(validateRecipe({ probes: [] }, { pages })).toBeNull();
  });
  it('runs probes without returning page text', () => {
    document.body.innerHTML = '<p class="x" title="Secret Title">Secret Title</p><img src="https://img.example.com/a.png">';
    const r = validateRecipe({ version: 1, probes: [{ id: 'p', measure: 'count', selector: 'p' }, { id: 't', measure: 'tags', selector: '*' }, { id: 'h', measure: 'srcHost', selector: 'img' }, { id: 's', measure: 'shape' }] }, { pages })!;
    const res = runRecipe(r, 'home', document, () => ({ title: 'Secret Title', videoId: 'dQw4w9WgXcQ', items: [{ kind: 'LIVE', name: 'SECRET NAME' }] }), /^LIVE$/);
    const text = recipeLines('home', 1, res, /^LIVE$/).join('\n');
    expect(res.p).toBe(1);
    expect(text).toContain('img.example.com');
    expect(text).toContain('LIVE');
    expect(text).not.toMatch(/Secret|SECRET|dQw4w9WgXcQ/);
  });
  it('keeps only enum words and key names in a shape', () => {
    expect(shapeOf({ dQw4w9WgXcQ: 1, title: 'A' }, 3)).toEqual({ title: 'str' });
    expect(shapeText({ title: 'Some text' })).toBe('{title: ?}');
    expect(safeValue('Some text')).toBe('?');
    expect(safeValue({ count: 3, ok: true })).toBe('{count: 3, ok: yes}');
  });
});
