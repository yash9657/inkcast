import Link from 'next/link';
import { STUDIO_HREF } from '@/components/marketing/site-config';
import { Drawing, type Board } from '../drawing';
import square from '../drawings/square.json';
import tall from '../drawings/tall.json';
import wide from '../drawings/wide.json';

const FORMATS: { aspect: string; board: Board; pen: string; use: string; weight: number }[] = [
  { aspect: '16:9', board: wide, pen: 'marker', use: 'YouTube, lessons, slides', weight: 1.2 },
  { aspect: '9:16', board: tall, pen: 'chalk', use: 'Shorts, Reels, TikTok', weight: 1.7 },
  { aspect: '1:1', board: square, pen: 'blueprint', use: 'Feeds and embeds', weight: 1.7 },
];

export function Formats() {
  return (
    <section className="lp-formats site-gutter" id="formats" aria-labelledby="formats-title">
      <h2 id="formats-title" className="site-heading">
        The same two circles, laid out for each screen.
      </h2>
      <p className="site-lede">
        Inkcast composes the board for the frame you pick. It draws with five pens: these are
        marker, chalk and blueprint, and there is also a pencil and a fine liner.
      </p>
      <ul className="lp-shapes">
        {FORMATS.map(({ aspect, board, pen, use, weight }) => (
          <li key={aspect} data-pen={pen}>
            <Link href={`${STUDIO_HREF}?aspect=${encodeURIComponent(aspect)}`}>
              <Drawing board={board} name={`format-${pen}`} weight={weight} />
              <strong>{aspect}</strong>
              <span>{use}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
