import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import GlobalError from '../global-error';

describe('global-error', () => {
  it('renders', () => {
    const html = renderToStaticMarkup(
      <GlobalError error={new Error('x')} reset={() => undefined} />
    );
    expect(html).toContain('Something went wrong');
    expect(html).toContain('x');
  });
});
