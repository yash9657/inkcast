'use client';

import { useEffect, useRef, useState, type CSSProperties, type SyntheticEvent } from 'react';

/**
 * A film with a still in front of it. Nothing but the still is fetched until play is
 * pressed, and a failed download leaves a way to retry or open the file directly.
 *
 * `data-state` is what the page can style by. `playing` includes the wait for the first
 * frame, so the landing page can keep the film in view (`site.css`, step 5).
 */
export function Film({
  src,
  poster,
  captions,
  title,
  width = 1920,
  height = 1080,
  cta = 'Play the film',
  button = 'over',
}: {
  src: string;
  poster: string;
  captions?: string;
  /** Names the player and the play button for assistive technology. */
  title: string;
  width?: number;
  height?: number;
  cta?: string;
  /** Where play sits: over the still's corner, or under it when the drawing needs the room. */
  button?: 'over' | 'below';
}) {
  const player = useRef<HTMLVideoElement>(null);
  const playButton = useRef<HTMLButtonElement>(null);
  const attempt = useRef(0);
  const [state, setState] = useState<'idle' | 'playing' | 'paused' | 'failed'>('idle');
  const watching = state === 'playing' || state === 'paused';

  // The button and the player replace each other, so hand focus on. Never take it from
  // something else on the page.
  useEffect(() => {
    if (state !== 'playing' && state !== 'failed') return;
    const video = player.current;
    const focused = document.activeElement;
    if (focused !== document.body && focused !== video) return;
    (state === 'playing' ? video : playButton.current)?.focus({ preventScroll: true });
  }, [state]);

  const play = async () => {
    const video = player.current;
    if (!video) return;
    const retry = state === 'failed';
    const mine = ++attempt.current;
    setState('playing');
    try {
      if (retry) video.load();
      // Called straight from the click, so phones allow sound.
      await video.play();
    } catch (error) {
      // `load()` also rejects the attempt before it, which is no longer our business.
      if (mine !== attempt.current) return;
      // Paused before the first frame, by the visitor or by another film: not a failure.
      const stopped = error instanceof DOMException && error.name === 'AbortError';
      setState((now) => (now === 'failed' || !stopped ? 'failed' : 'idle'));
    }
  };

  return (
    <div
      className="site-film"
      data-button={button}
      data-state={state}
      style={{ '--film-shape': `${width} / ${height}` } as CSSProperties}
    >
      <video
        ref={player}
        aria-label={title}
        hidden={!watching}
        controls
        playsInline
        preload="none"
        width={width}
        height={height}
        onPlay={(event) => {
          pauseOthers(event);
          setState('playing');
        }}
        onPause={() => setState((now) => (now === 'playing' ? 'paused' : now))}
        onError={() => setState('failed')}
      >
        <source src={src} type="video/mp4" onError={() => setState('failed')} />
        {captions ? <track kind="captions" src={captions} srcLang="en" label="English" /> : null}
      </video>
      {watching ? null : (
        <>
          {/* Pre-sized and already compressed; the app does not run an image optimiser. */}
          <img src={poster} alt="" width={width} height={height} loading="lazy" decoding="async" />
          <button ref={playButton} type="button" className="site-film-play" onClick={play}>
            <svg viewBox="0 0 12 14" width="12" height="14" aria-hidden>
              <path d="M0 0L12 7L0 14Z" fill="currentColor" />
            </svg>
            {state === 'failed' ? 'Try again' : cta}
            <span className="sr-only">: {title}</span>
          </button>
          {state === 'failed' ? (
            <p role="alert" className="site-film-error">
              The film could not play. <a href={src}>Open the file directly</a>.
            </p>
          ) : null}
        </>
      )}
    </div>
  );
}

/** One narrator at a time: starting a film pauses any other on the page. */
function pauseOthers(event: SyntheticEvent<HTMLVideoElement>) {
  for (const video of document.querySelectorAll<HTMLVideoElement>('.site-film video')) {
    if (video !== event.currentTarget) video.pause();
  }
}
