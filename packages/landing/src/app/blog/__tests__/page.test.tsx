import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import BlogIndex from '../page';

describe('blog index', () => {
  it('renders and lists posts', () => {
    const html = renderToStaticMarkup(<BlogIndex />);
    expect(html.length).toBeGreaterThan(0);
    expect(html).toContain('systematic-review');
    expect(html).toContain('words');
    expect(html).toContain('min read');
  });
});
