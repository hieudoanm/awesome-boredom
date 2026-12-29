import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Reveal from '../Reveal';

describe('Reveal', () => {
  it('renders children in inView mode', () => {
    const { container } = render(
      <Reveal mode="inView">
        <span>hi</span>
      </Reveal>
    );
    expect(container.textContent).toContain('hi');
  });

  it('renders children in animate mode', () => {
    const { container } = render(
      <Reveal mode="animate">
        <span>hi</span>
      </Reveal>
    );
    expect(container.textContent).toContain('hi');
  });

  it('applies className', () => {
    const { container } = render(
      <Reveal className="x-test">
        <span />
      </Reveal>
    );
    expect(container.querySelector('.x-test')).toBeTruthy();
  });
});
