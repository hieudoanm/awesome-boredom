import { renderToStaticMarkup } from 'react-dom/server';
import type { ReactElement } from 'react';
import { describe, expect, it, vi } from 'vitest';

vi.mock('next/navigation', () => ({
  notFound: vi.fn(() => {
    throw new Error('NOT_FOUND');
  }),
}));

const renderPage = async (
  page: unknown,
  props: Record<string, unknown>
): Promise<string> => {
  const result = await (page as (p: unknown) => unknown)(props);
  return renderToStaticMarkup(result as ReactElement);
};

describe('blog/[slug] page', () => {
  it('renders a post', async () => {
    const mod = await import('../page');
    const params = mod.generateStaticParams();
    expect(params.length).toBeGreaterThan(0);
    const html = await renderPage(mod.default, {
      params: Promise.resolve(params[0]),
    });
    expect(html).toContain('Boredom');
    expect(html).toContain('References');
    expect(html).toContain('words');
    expect(html).toContain('min read');
  });

  it('calls notFound for an unknown slug', async () => {
    const mod = await import('../page');
    await expect(
      renderPage(mod.default, { params: Promise.resolve({ slug: 'nope' }) })
    ).rejects.toThrow('NOT_FOUND');
  });

  it('returns empty metadata for an unknown slug', async () => {
    const mod = await import('../page');
    const meta = await mod.generateMetadata({
      params: Promise.resolve({ slug: 'nope' }),
    });
    expect(meta).toEqual({});
  });

  it('generates metadata', async () => {
    const mod = await import('../page');
    const params = mod.generateStaticParams();
    const meta = await mod.generateMetadata({
      params: Promise.resolve(params[0] ?? { slug: '' }),
    });
    expect(meta.title).toBeTruthy();
  });
});
