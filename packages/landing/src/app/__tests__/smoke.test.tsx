import { renderToStaticMarkup } from 'react-dom/server';
import type { ReactElement } from 'react';
import { describe, expect, it, vi } from 'vitest';

vi.mock('next/navigation', () => ({
  useRouter: () => ({ push: vi.fn(), replace: vi.fn(), prefetch: vi.fn() }),
  usePathname: () => '/',
  useSearchParams: () => new URLSearchParams(),
  useParams: () => ({}),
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

describe('home page', () => {
  it('renders without crashing', async () => {
    const mod = await import('../page');
    const html = renderToStaticMarkup(mod.default() as ReactElement);
    expect(html).toContain('Awesome Boredom');
    expect(html).toContain('blog');
  });
});

describe('blog index', () => {
  it('renders and lists posts', async () => {
    const mod = await import('../blog/page');
    const html = renderToStaticMarkup(mod.default() as ReactElement);
    expect(html.length).toBeGreaterThan(0);
    expect(html).toContain('systematic-review');
    expect(html).toContain('words');
    expect(html).toContain('min read');
  });
});

describe('blog/[slug] page', () => {
  it('renders a post', async () => {
    const mod = await import('../blog/[slug]/page');
    const params = await mod.generateStaticParams();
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
    const mod = await import('../blog/[slug]/page');
    await expect(
      renderPage(mod.default, { params: Promise.resolve({ slug: 'nope' }) })
    ).rejects.toThrow('NOT_FOUND');
  });
  it('returns empty metadata for an unknown slug', async () => {
    const mod = await import('../blog/[slug]/page');
    const meta = await mod.generateMetadata({
      params: Promise.resolve({ slug: 'nope' }),
    });
    expect(meta).toEqual({});
  });
  it('generates metadata', async () => {
    const mod = await import('../blog/[slug]/page');
    const params = await mod.generateStaticParams();
    const meta = await mod.generateMetadata({
      params: Promise.resolve(params[0] ?? {}),
    });
    expect(meta?.title).toBeTruthy();
  });
});
