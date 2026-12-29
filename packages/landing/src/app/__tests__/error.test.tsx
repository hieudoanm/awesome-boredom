import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import ErrorPage from '../error';

describe('error', () => {
  it('renders', () => {
    const html = renderToStaticMarkup(
      <ErrorPage error={new Error('x')} reset={() => undefined} />
    );
    expect(html).toContain('Something went wrong');
    expect(html).toContain('x');
  });
});
