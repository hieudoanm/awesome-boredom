import { openUrl } from '@tauri-apps/plugin-opener';
import type { AnchorHTMLAttributes, MouseEvent } from 'react';

interface ExternalLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
}

const isTauri = (): boolean => '__TAURI_INTERNALS__' in window;

export const ExternalLink = ({ href, onClick, children, ...props }: ExternalLinkProps) => {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (event.defaultPrevented || !isTauri()) return;
    event.preventDefault();
    void openUrl(href).catch(() => {
      window.open(href, '_blank', 'noopener,noreferrer');
    });
  };

  return (
    <a href={href} target="_blank" rel="noopener noreferrer" onClick={handleClick} {...props}>
      {children}
    </a>
  );
};
