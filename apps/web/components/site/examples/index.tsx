import type { CSSProperties } from 'react';
import { repoPath } from '@/components/marketing/site-config';
import { cn } from '@/lib/utils';
import { Drawing } from '../drawing';
import { hosted } from '../deployment';
import { Film } from '../film';
import { PromptBox } from '../prompt-box';
import { FILMS, narration, type ExampleFilm } from './films';

/*
 * Six films. Each one's section is painted the colour of its own board, so the drawing
 * sits on the page and not in a frame, and the layout follows the film's shape. The one
 * movement is the row of small boards at the top, drawn left to right.
 */

/** Page order. The row of small boards follows it. */
const ORDER: ExampleFilm[] = [
  FILMS.gps,
  FILMS.gradientDescent,
  FILMS.moonPhases,
  FILMS.pythagoras,
  FILMS.hashMap,
  FILMS.longitude,
];

export function Examples() {
  const storyboards = repoPath('tree/main/examples/films');
  return (
    <>
      <section className="ex-top site-gutter">
        <h1 className="site-title">Six films, and who made what.</h1>
        <p className="site-lede">
          Inkcast wrote the first one from a one-page document, and it was edited afterwards. Claude
          wrote and drew the other five, and Inkcast voiced and rendered them. All have captions.
        </p>
        <ul className="ex-index">
          {ORDER.map((film, i) => (
            <li
              key={film.id}
              data-pen={film.pen}
              data-shape={film.shape}
              style={{ '--ratio': film.width / film.height, '--i': i } as CSSProperties}
            >
              <a href={`#${film.id}`}>
                <Drawing board={film.board} name={`index-${film.id}`} motion="play" weight={1.8} />
                <strong>{film.short}</strong>
                <span>{film.length}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <Example film={FILMS.gps} className="ex-wide" />

      <section className="ex-written site-gutter" aria-labelledby="written-title">
        <h2 id="written-title" className="site-heading">
          Claude wrote the next five.
        </h2>
        <div>
          <p>
            Claude is an AI model made by Anthropic. It wrote each script and storyboard and drew
            the pictures as vector art. Inkcast then spoke the script with a voice model on our own
            machine, timed the pen to the words and rendered the video.
          </p>
          <p>
            So these show what the pens, the voices and the renderer can do. They do not show what
            one question gets you: type one of these titles into Inkcast and you will get a
            different film.
            {storyboards ? (
              <>
                {' '}
                You can <a href={storyboards}>read all five storyboards</a>.
              </>
            ) : null}
          </p>
        </div>
      </section>

      <Example film={FILMS.gradientDescent} className="ex-wide" side="left" />
      <div className="ex-pair">
        <Example film={FILMS.moonPhases} />
        <Example film={FILMS.pythagoras} />
      </div>
      <div className="ex-stagger">
        <Example film={FILMS.hashMap} />
        <Example film={FILMS.longitude} />
      </div>

      <section className="ex-ask site-gutter" aria-labelledby="ask-title">
        <h2 id="ask-title" className="site-heading">
          Now try one of your own.
        </h2>
        <PromptBox id="topic" />
        {hosted ? <p>Films made on this site run up to about 75 seconds.</p> : null}
      </section>
    </>
  );
}

function Example({
  film,
  className,
  side,
}: {
  film: ExampleFilm;
  className?: string;
  side?: 'left';
}) {
  const storyboard = film.storyboard ? repoPath(`blob/main/${film.storyboard}`) : null;
  const facts = [
    ['Written by', film.by],
    ['Pen', film.penName],
    ['Voice', film.voice],
    ['Runs', `${film.length}, in ${film.shape}`],
  ];
  return (
    <article
      id={film.id}
      className={cn('ex-film', className)}
      data-pen={film.pen}
      data-shape={film.shape}
      data-side={side}
      aria-labelledby={`${film.id}-title`}
    >
      <Film
        title={film.title}
        src={film.video}
        poster={film.poster}
        captions={film.captions}
        width={film.width}
        height={film.height}
        button="below"
      />
      <div className="ex-text">
        <h2 id={`${film.id}-title`}>{film.title}</h2>
        <p>{film.about}</p>
        <dl className="ex-facts">
          {facts.map(([term, value]) => (
            <div key={term}>
              <dt>{term}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <div className="ex-more">
          {storyboard ? <a href={storyboard}>See the storyboard file</a> : null}
          <details>
            <summary>Read the narration</summary>
            <p>{narration(film)}</p>
          </details>
        </div>
      </div>
    </article>
  );
}
