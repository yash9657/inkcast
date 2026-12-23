'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { repoUrl, sectionLinks, STUDIO_HREF } from '@/components/marketing/site-config';
import { SiteLogo } from './site-logo';

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      toggle.current?.focus();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="site-header">
      <SiteLogo />
      {/* Before the links it opens, so Tab goes from one to the other. */}
      <button
        ref={toggle}
        type="button"
        className="site-menu"
        aria-expanded={open}
        aria-controls="site-nav"
        onClick={() => setOpen((value) => !value)}
      >
        {open ? 'Close' : 'Menu'}
      </button>
      <nav id="site-nav" aria-label="Main" className="site-nav" data-open={open || undefined}>
        {sectionLinks.map((link) => (
          <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>
            {link.label}
          </Link>
        ))}
        {repoUrl ? <a href={repoUrl}>GitHub</a> : null}
      </nav>
      <Link href={STUDIO_HREF} className="site-header-studio">
        Open studio
      </Link>
    </header>
  );
}
