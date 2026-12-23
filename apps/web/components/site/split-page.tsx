import type { ReactNode } from 'react';
import { Drawing, type Board } from './drawing';

/** A page with one thing to say, beside one drawing. Goes straight inside `SiteShell`. */
export function SplitPage({
  title,
  children,
  board,
  name,
  label,
  wideOnly = false,
}: {
  title: string;
  children: ReactNode;
  board: Board;
  /** Names the drawing's pen. */
  name: string;
  /** What the drawing shows. Leave out when the text already says so. */
  label?: string;
  /** Drop the drawing on phones, where a form has to come first. */
  wideOnly?: boolean;
}) {
  return (
    <div className="site-split" data-board={wideOnly ? 'wide-only' : undefined}>
      <div className="site-split-text">
        <h1>{title}</h1>
        {children}
      </div>
      <div className="site-split-board">
        <Drawing board={board} name={name} motion="play" weight={1.2} label={label} />
      </div>
    </div>
  );
}
