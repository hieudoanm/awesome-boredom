import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import HomePage from '../page';

describe('home page', () => {
  it('renders without crashing', () => {
    const html = renderToStaticMarkup(<HomePage />);
    expect(html).toContain('Awesome Boredom');
    expect(html).toContain('blog');
  });
});
