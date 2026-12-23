import type { ReactNode } from 'react';
import { siteFontVariables } from '@/lib/site-fonts';
import { cn } from '@/lib/utils';
import '@/app/site.css';
import { SiteFooter } from './site-footer';
import { SiteHeader } from './site-header';

/**
 * Every public page goes inside this. It carries the `.site` scope: the fonts, the
 * colours and the shapes of `app/site.css`, which also re-points the shared semantic
 * tokens, so `components/ui` primitives inside it take the public look unchanged.
 */
export function SiteShell({
  children,
  header = <SiteHeader />,
  footer = <SiteFooter />,
  className,
}: {
  children: ReactNode;
  /** Pass `null` to leave the header or footer out. */
  header?: ReactNode;
  footer?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn('site', siteFontVariables, className)}>
      {header}
      <main id="main">{children}</main>
      {footer}
    </div>
  );
}
