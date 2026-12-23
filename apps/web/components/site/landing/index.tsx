import { STUDIO_HREF } from '@/components/marketing/site-config';
import { accountNote } from '../deployment';
import { PromptBox } from '../prompt-box';
import { STARTERS } from '../prompts';
import { Drawing } from '../drawing';
import hero from '../drawings/hero.json';
import { RedrawButton } from '../redraw-button';
import { Formats } from './formats';
import { Lesson } from './lesson';
import { SelfHost } from './self-host';
import { Source } from './source';

/*
 * The landing page is one Inkcast lesson.
 *
 *   1. A question, the box to ask your own, and a drawing that answers it.
 *   2. The lesson. Scrolling draws it, and the last drawing becomes the film. Then the
 *      box again.
 *   3. The source document beside what the narrator says.
 *   4. The three frames, at their true proportions.
 *   5. How to run it, and what it does badly.
 *
 * Copy rules: the narration is quoted from `public/showcase/gps-v4.vtt` and the source
 * from `examples/benchmarks/gps/source.md`, word for word. The drawings are not from
 * that film, and the page says so.
 */

export function Landing() {
  return (
    <>
      <section className="lp-hero" id="ask">
        <div className="lp-hero-text">
          <h1>How does GPS find your phone?</h1>
          <p>
            Ask Inkcast a question, or give it your notes, a PDF or a link. It writes a lesson,
            draws it and narrates it as a video.
          </p>
          <PromptBox id="topic" />
          <p className="lp-hero-note">
            Or start from our notes on{' '}
            {STARTERS.map(({ id, label }, i) => (
              <span key={id}>
                {i > 0 ? ' or ' : null}
                <a href={`${STUDIO_HREF}?example=${id}`}>{label}</a>
              </span>
            ))}
            . {accountNote}
          </p>
        </div>
        <div className="lp-hero-board" data-redraw>
          <Drawing
            board={hero}
            name="hero"
            motion="play"
            weight={1.1}
            label="Marker drawing: four satellites send signals to a phone, which shows a blue dot on a map"
          />
          <RedrawButton />
        </div>
      </section>
      <Lesson />
      <section className="lp-ask site-gutter" aria-labelledby="ask-title">
        <h2 id="ask-title" className="site-heading">
          Now try one of your own.
        </h2>
        <PromptBox id="topic-again" />
      </section>
      <Source />
      <Formats />
      <SelfHost />
    </>
  );
}
