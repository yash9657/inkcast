import Link from 'next/link';
import { LICENCE, repoUrl, sectionLinks, STUDIO_HREF } from '@/components/marketing/site-config';
import { Drawing } from './drawing';
import line from './drawings/signoff.json';
import lineSmall from './drawings/signoff-small.json';

/** The colophon. One pen line runs down from the page above and underlines the credit. */
export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-signoff">
        <Drawing board={line} name="signoff" weight={1.15} motion="scroll" pen={false} />
        <Drawing board={lineSmall} name="signoff-small" motion="scroll" weight={1.7} pen={false} />
        <p>Drawn by Inkcast</p>
      </div>
      <div className="site-colophon site-gutter">
        <div>
          <h2>Type</h2>
          <p>
            Familjen Grotesk for headings, Atkinson Hyperlegible Next for reading, Shantell Sans for
            the handwriting. All open fonts.
          </p>
        </div>
        <div>
          <h2>Ink</h2>
          <ul className="site-ink-key">
            <li data-ink="ink">Objects</li>
            <li data-ink="blue">Signals and position</li>
            <li data-ink="red">What to notice</li>
          </ul>
        </div>
        <div>
          <h2>Code</h2>
          <p>{LICENCE}</p>
          <ul>
            {repoUrl ? (
              <li>
                <a href={repoUrl}>Source on GitHub</a>
              </li>
            ) : null}
            <li>
              <Link href="/#self-host">How to run it</Link>
            </li>
          </ul>
        </div>
        <nav aria-label="Footer">
          <h2>Go to</h2>
          <ul>
            <li>
              <Link href={STUDIO_HREF}>Studio</Link>
            </li>
            {sectionLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
