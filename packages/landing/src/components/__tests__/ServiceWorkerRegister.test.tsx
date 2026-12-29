import { render } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import ServiceWorkerRegister from '../ServiceWorkerRegister';

describe('ServiceWorkerRegister', () => {
  it('renders nothing and does not register outside production', () => {
    const register = vi.fn();
    Object.defineProperty(navigator, 'serviceWorker', {
      value: { register },
      configurable: true,
    });
    const { container } = render(<ServiceWorkerRegister />);
    expect(container.innerHTML).toBe('');
    expect(register).not.toHaveBeenCalled();
  });
});
