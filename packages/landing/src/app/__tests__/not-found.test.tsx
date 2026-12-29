import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import NotFound from '../not-found';

describe('not-found', () => {
  it('renders', () => {
    const html = renderToStaticMarkup(<NotFound />);
    expect(html).toContain('404');
    expect(html).toContain('This page doesn’t exist.');
  });
});
