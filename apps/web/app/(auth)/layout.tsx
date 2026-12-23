import type { Viewport } from 'next';
import { SiteLogo, SiteShell } from '@/components/site';

export const viewport: Viewport = { themeColor: '#ffffff', colorScheme: 'light' };

/** Only the way home: a visitor half-way through a sign-in has one thing to do. */
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <SiteShell
      header={
        <header className="site-header">
          <SiteLogo />
        </header>
      }
      footer={null}
    >
      {children}
    </SiteShell>
  );
}
