import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import Loading from '../loading';

describe('loading', () => {
  it('renders', () => {
    const html = renderToStaticMarkup(<Loading />);
    expect(html).toContain('animate-spin');
  });
});
