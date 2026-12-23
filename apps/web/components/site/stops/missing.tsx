import Link from 'next/link';
import { SiteShell } from '../site-shell';
import { SplitPage } from '../split-page';
import board from '../drawings/apart.json';
import { Button } from '@/components/ui';

/** The 404. Loaded on demand by `app/not-found.tsx`. */
export default function Missing() {
  return (
    <SiteShell footer={null}>
      <SplitPage
        title="There is no page at this address."
        board={board}
        name="apart"
        label="Marker drawing: two satellites, each with a circle around it. The circles do not touch, and a note says: no crossing, so no such place."
      >
        <p>The link may be mistyped, or the film it pointed to is no longer shared.</p>
        <div className="site-actions">
          <Button size="lg" render={<Link href="/" />}>
            Go to the homepage
          </Button>
          <Button size="lg" variant="secondary" render={<Link href="/studio" />}>
            Make a film
          </Button>
        </div>
      </SplitPage>
    </SiteShell>
  );
}
