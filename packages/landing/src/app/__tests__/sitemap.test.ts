import { describe, expect, it } from 'vitest';
import sitemap from '../sitemap';

describe('sitemap', () => {
  it('produces valid entries with absolute urls', () => {
    const entries = sitemap();
    expect(entries.length).toBeGreaterThan(0);
    for (const entry of entries) {
      expect(entry.url).toMatch(/^https?:\/\//);
    }
  });
});
