import Link from 'next/link';
import { SiteShell } from '../site-shell';
import { SplitPage } from '../split-page';
import board from '../drawings/broken.json';
import { Button } from '@/components/ui';

/** The error page. Loaded on demand by `app/error.tsx`. */
export default function Broken({ reset }: { reset: () => void }) {
  return (
    <SiteShell footer={null}>
      <SplitPage
        title="This page stopped part-way."
        board={board}
        name="broken"
        label="Marker drawing: a circle that breaks off before it closes, with a red cross and a note: it stopped here."
      >
        <p>
          Something went wrong while it was loading. Nothing you made has been lost. Try it again,
          or open your library.
        </p>
        <div className="site-actions">
          <Button size="lg" onClick={reset}>
            Try again
          </Button>
          <Button size="lg" variant="secondary" render={<Link href="/library" />}>
            Open library
          </Button>
        </div>
      </SplitPage>
    </SiteShell>
  );
}
