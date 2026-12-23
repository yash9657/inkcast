import type { ReactNode } from 'react';
import { Drawing, type Board } from '../drawing';
import lesson1 from '../drawings/lesson-1.json';
import lesson2 from '../drawings/lesson-2.json';
import lesson2Held from '../drawings/lesson-2-held.json';
import lesson3 from '../drawings/lesson-3.json';
import lesson4 from '../drawings/lesson-4.json';
import { Film } from '../film';

/*
 * Each step is a paragraph and its drawing. Stacked, that is simply the reading order.
 * On a wide screen the drawings leave the flow and share one pinned board: see the
 * `lp-run` rules in `app/site.css`, which hold all of the timing.
 */
const STEPS: { title: string; narration: string; board: Board; held?: Board; alt: string }[] = [
  {
    title: 'A signal carries the time it left',
    narration:
      'Each GPS satellite broadcasts a radio signal stamped with the time it was sent, plus information about its orbit. Your phone notes when that signal arrives, so travel time multiplied by the speed of light gives a range estimate.',
    board: lesson1,
    alt: 'A satellite sends a signal to a phone. It arrives 0.07 seconds later. 0.07 seconds times 300,000,000 metres per second is about 21,000 kilometres.',
  },
  {
    title: 'One range gives a circle',
    narration:
      'This picture is a two-dimensional schematic. One range places you on a circle around its satellite.',
    board: lesson2,
    alt: 'A circle around one satellite, labelled: you are on this circle.',
  },
  {
    title: 'Two ranges leave two places',
    narration:
      'A second range, holding at the same time, leaves two possibilities where the circles cross.',
    board: lesson3,
    held: lesson2Held,
    alt: 'A second circle crosses the first at two points, labelled: here? or here?',
  },
  {
    title: 'Four satellites, four unknowns',
    narration:
      'Four independent measurements from four satellites in suitable positions are solved together for all four at once, so your phone needs no atomic clock of its own.',
    board: lesson4,
    alt: 'Four satellites joined to one phone, beside a list of four unknowns: x, y, z and clock error.',
  },
];

export function Lesson() {
  return (
    <section className="lp-lesson" id="lesson" aria-labelledby="lesson-title">
      <div className="site-gutter lp-lesson-intro">
        <h2 id="lesson-title" className="site-heading">
          {/* One of these shows: scrolling only draws where the browser and the visitor allow. */}
          <span className="lp-cue-scroll">Keep scrolling, and the answer gets drawn.</span>
          <span className="lp-cue-still">Here is the answer, one drawing at a time.</span>
        </h2>
        <p className="site-lede">
          The words are the narration from a film Inkcast made. The drawings were made for this
          page, and every stroke comes out of Inkcast’s own renderer.
        </p>
      </div>
      <div className="lp-run">
        <div className="lp-stage" aria-hidden />
        {STEPS.map((step, i) => (
          <Step key={step.title} n={i + 1} title={step.title} text={<p>{step.narration}</p>}>
            {step.held ? (
              <Drawing board={step.held} name={`held-${i + 1}`} weight={1.15} className="lp-held" />
            ) : null}
            <Drawing
              board={step.board}
              name={`lesson-${i + 1}`}
              motion="scroll"
              weight={1.15}
              label={step.alt}
            />
          </Step>
        ))}
        <Step
          n={5}
          title="Now watch the whole film"
          text={
            <>
              <p>
                How GPS finds your position. 2 minutes 47 seconds, narrated, with captions. The last
                drawing was laid out to match this frame of it.
              </p>
              <p className="lp-small">
                Two of its pictures are AI-generated illustrations, and it was edited after the
                first render.
              </p>
            </>
          }
        >
          <Film
            title="How GPS finds your position"
            src="/showcase/gps-v4.mp4"
            poster="/showcase/gps-v4-four-unknowns.webp"
            captions="/showcase/gps-v4.vtt"
          />
        </Step>
      </div>
    </section>
  );
}

function Step({
  n,
  title,
  text,
  children,
}: {
  n: number;
  title: string;
  text: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="lp-step" data-step={n}>
      <div className="lp-step-text">
        <h3>{title}</h3>
        {text}
      </div>
      <div className="lp-board">{children}</div>
    </div>
  );
}
