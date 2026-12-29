import { beforeEach, describe, expect, it, vi } from 'vitest';

vi.mock('node:fs', () => ({
  readFileSync: vi.fn(),
  readdirSync: vi.fn(),
}));

import { readdirSync, readFileSync } from 'node:fs';

const mockedReaddir = vi.mocked(readdirSync);
const mockedRead = vi.mocked(readFileSync);

beforeEach(() => {
  vi.resetModules();
  vi.clearAllMocks();
});

describe('getBlogPosts', () => {
  it('returns empty when the blog directory is missing', async () => {
    mockedReaddir.mockImplementation(() => {
      throw new Error('ENOENT');
    });
    const { getBlogPosts } = await import('../blog');
    expect(getBlogPosts()).toEqual([]);
  });

  it('falls back to the filename when frontmatter has no title', async () => {
    mockedReaddir.mockReturnValue(['plain.md'] as never);
    mockedRead.mockReturnValue('no frontmatter here' as never);
    const { getBlogPosts } = await import('../blog');
    const posts = getBlogPosts();
    expect(posts[0]?.title).toBe('plain');
    expect(posts[0]?.date).toBe('');
    expect(posts[0]?.summary).toBe('');
  });

  it('parses frontmatter and sorts newest post first', async () => {
    mockedReaddir.mockReturnValue(['aaa.md', 'zzz.md'] as never);
    mockedRead.mockImplementation(((p: string) =>
      p.includes('aaa')
        ? '---\ntitle: A\ndate: 2020-01-01\nsummary: sa\n---\nbody a'
        : '---\ntitle: Z\ndate: 2021-01-01\nsummary: sz\n---\nbody z') as never);
    const { getBlogPosts, getBlogPost } = await import('../blog');
    const posts = getBlogPosts();
    expect(posts.map((post) => post.slug)).toEqual(['zzz', 'aaa']);
    expect(posts[1]?.title).toBe('A');
    expect(posts[1]?.html).toContain('body a');
    expect(getBlogPost('zzz')?.title).toBe('Z');
    expect(getBlogPost('missing')).toBeUndefined();
  });

  it('derives date labels, folded summaries, word counts, and reading time', async () => {
    mockedReaddir.mockReturnValue(['post.md'] as never);
    mockedRead.mockReturnValue(
      '---\ntitle: Post\ndate: 2021-01-01\nsummary: >\n  A folded\n  summary.\n---\n# Heading\n\nOne **two** [three](https://example.com) `four`.\n\n- five\n' as never
    );
    const { getBlogPosts } = await import('../blog');
    const post = getBlogPosts()[0];
    expect(post?.dateLabel).toBe('1 January 2021');
    expect(post?.summary).toBe('A folded summary.');
    expect(post?.wordCount).toBe(5);
    expect(post?.readingTimeMinutes).toBe(1);
  });
});

describe('word count helpers', () => {
  it('counts prose words without markdown syntax or code blocks', async () => {
    const { countWords, readingTimeFor } = await import('../blog');
    expect(
      countWords(
        '## Heading\n\nOne two [three](https://example.com).\n\n```ts\nconst ignored = true;\n```\n'
      )
    ).toBe(4);
    expect(readingTimeFor(1)).toBe(1);
    expect(readingTimeFor(200)).toBe(1);
    expect(readingTimeFor(201)).toBe(2);
  });
});
