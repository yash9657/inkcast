import type { CSSProperties } from 'react';
import { cn } from '@/lib/utils';

/**
 * A board drawn by Inkcast's renderer, as inline SVG.
 *
 * The strokes come from `packages/render/scripts/export-site-drawings.mts`, which also
 * works out when each one starts (`a`) and ends (`b`) as a share of the whole drawing,
 * and where the pen is (`pen`). Everything after that is CSS in `app/site.css`:
 *
 *   play     draws itself once, over `--draw-time`
 *   scroll   is drawn by scrolling, over `--draw-from` to `--draw-to` of `--draw-timeline`
 *   still    is simply finished
 *
 * The markup is always the finished drawing. Motion is added on top where the browser
 * supports it and the visitor has not asked for less, so nothing depends on JavaScript.
 */

type Ink = 'ink' | 'blue' | 'red' | 'green' | 'mute' | 'dot';
type Item = {
  c: string;
  a?: number;
  b?: number;
  /** A stroke: path data, width, and whether it is filled in. */
  d?: string;
  w?: number;
  f?: number;
  /** A handwritten label. */
  t?: string;
  x?: number;
  y?: number;
  s?: number;
  anchor?: string;
};
export type Board = { w: number; h: number; items: Item[]; pen?: number[][] };

const INK: Record<Ink, string> = {
  ink: 'var(--draw-ink)',
  blue: 'var(--draw-blue)',
  red: 'var(--draw-red)',
  green: 'var(--draw-green)',
  mute: 'var(--draw-mute)',
  dot: 'var(--draw-blue)',
};

export function Drawing({
  board,
  name,
  label,
  motion = 'still',
  pen = motion !== 'still',
  weight = 1,
  className,
}: {
  board: Board;
  /** Unique on the page. Names the pen's keyframes. */
  name: string;
  /** What the drawing shows. Leave out when the text beside it already says so. */
  label?: string;
  motion?: 'play' | 'scroll' | 'still';
  pen?: boolean;
  /** Multiplies every stroke width, for boards shown small. */
  weight?: number;
  className?: string;
}) {
  const track = pen && board.pen?.length ? board.pen : null;
  return (
    <svg
      viewBox={`0 0 ${board.w} ${board.h}`}
      className={cn('site-drawing', className)}
      data-motion={motion}
      {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}
    >
      {board.items.map((item, i) => {
        const colour = INK[item.c as Ink];
        const when =
          motion === 'still' ? undefined : ({ '--a': item.a, '--b': item.b } as CSSProperties);
        return item.d ? (
          <path
            key={i}
            d={item.d}
            pathLength={motion === 'still' ? undefined : 1}
            stroke={colour}
            strokeWidth={Math.round((item.w ?? 1) * weight * 10) / 10}
            fill={item.f ? colour : undefined}
            style={when}
          />
        ) : (
          <text
            key={i}
            x={item.x}
            y={item.y}
            textAnchor={item.anchor as 'start' | 'middle' | 'end'}
            fill={colour}
            style={{ ...when, '--size': `${item.s}px` } as CSSProperties}
          >
            {item.t}
          </text>
        );
      })}
      {track ? (
        <>
          <style>{penKeyframes(name, track)}</style>
          <g className="site-pen" style={{ '--pen': `pen-${name}` } as CSSProperties}>
            {/* The marker from styles/marker.json, held at the angle the renderer holds it. */}
            <g transform="rotate(151)">
              <path d="M-7 0L7-3L9-22L-9-22Z" fill="var(--draw-ink)" />
              <path d="M-13-22L13-22L13-32L-13-32Z" fill="#dfe4ea" />
              <path
                d="M-15-32L15-32L15-110Q15-120 5-120L-5-120Q-15-120-15-110Z"
                fill="var(--draw-blue)"
              />
              <path
                d="M-12-120L12-120L12-130Q12-132 9-132L-9-132Q-12-132-12-130Z"
                fill="var(--draw-ink)"
              />
            </g>
          </g>
        </>
      ) : null}
    </svg>
  );
}

function penKeyframes(name: string, track: number[][]): string {
  const stops = track.map(([t, x, y]) => {
    const at = Math.round((t ?? 0) * 10000) / 100;
    return `${at}%{transform:translate(${x}px,${y}px)}`;
  });
  return `@keyframes pen-${name}{${stops.join('')}}`;
}
