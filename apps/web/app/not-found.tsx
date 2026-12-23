'use client';
import dynamic from 'next/dynamic';

/**
 * Next puts the root 404 in the payload of every route, the studio's included. Loading it
 * on demand keeps the public site's styles and drawing out of the app. It is still
 * rendered on the server, so the page works without JavaScript.
 */
const Missing = dynamic(() => import('@/components/site/stops/missing'));

export default function NotFound() {
  return <Missing />;
}
