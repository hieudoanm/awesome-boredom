import { renderToStaticMarkup } from 'react-dom/server';
import type { ReactElement } from 'react';
import { describe, expect, it } from 'vitest';

describe('root layout', () => {
  it('renders', async () => {
    const mod = await import('../layout');
    const element = await mod.default({ children: null });
    const html = renderToStaticMarkup(element as ReactElement);
    expect(html).toBeTruthy();
  });
});
