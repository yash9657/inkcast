'use client';
import dynamic from 'next/dynamic';
import { Button } from '@/components/ui';

/**
 * On demand for the same reason as `not-found.tsx`. A failed download is one of the ways
 * to end up here, so if the page itself cannot be fetched there is a plain one in hand.
 */
const Broken = dynamic(() => import('@/components/site/stops/broken').catch(() => Plain));

function Plain({ reset }: { reset: () => void }) {
  return (
    <main id="main" className="container-page py-16">
      <h1 className="display-md">This page stopped part-way.</h1>
      <p className="mt-4 mb-8 max-w-md">
        Something went wrong while it was loading. Nothing you made has been lost.
      </p>
      <Button onClick={reset}>Try again</Button>
    </main>
  );
}

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return <Broken reset={reset} />;
}
