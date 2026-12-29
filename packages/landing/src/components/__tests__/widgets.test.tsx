import { render } from '@testing-library/react';
import { createElement } from 'react';
import { describe, expect, it, vi } from 'vitest';
import Reveal from '../Reveal';
import ServiceWorkerRegister from '../ServiceWorkerRegister';

describe('Reveal', () => {
  it('renders children in inView mode', () => {
    const { container } = render(
      createElement(
        Reveal,
        { mode: 'inView' },
        createElement('span', null, 'hi')
      )
    );
    expect(container.textContent).toContain('hi');
  });

  it('renders children in animate mode', () => {
    const { container } = render(
      createElement(
        Reveal,
        { mode: 'animate' },
        createElement('span', null, 'hi')
      )
    );
    expect(container.textContent).toContain('hi');
  });

  it('applies className', () => {
    const { container } = render(
      createElement(Reveal, { className: 'x-test' }, createElement('span'))
    );
    expect(container.querySelector('.x-test')).toBeTruthy();
  });
});

describe('ServiceWorkerRegister', () => {
  it('renders nothing and does not register outside production', () => {
    const register = vi.fn();
    Object.defineProperty(navigator, 'serviceWorker', {
      value: { register },
      configurable: true,
    });
    const { container } = render(createElement(ServiceWorkerRegister));
    expect(container.innerHTML).toBe('');
    expect(register).not.toHaveBeenCalled();
  });
});
