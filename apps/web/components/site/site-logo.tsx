import Link from 'next/link';

/** The public site signs itself with the name alone. The studio keeps the tile mark. */
export function SiteLogo() {
  return (
    <Link href="/" className="site-logo" aria-label="Inkcast home">
      inkcast
    </Link>
  );
}
