import type { Viewport } from 'next';
import { SiteShell } from '@/components/site';

/** The public site is a whiteboard in both themes, so the browser chrome is white too. */
export const viewport: Viewport = { themeColor: '#ffffff', colorScheme: 'light' };

export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  return <SiteShell>{children}</SiteShell>;
}
